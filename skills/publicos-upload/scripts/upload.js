// Upload a file to your account's media store, or delete one (write_post.md). Multipart: the envelope's
// fields as form fields, `data` as a JSON string, the file as `file`. The quota is your account's, on its SSP.
//   node upload.js <path> [--mime=image/png]        -> prints the id and the URL (use the URL in a post or a profile record)
//                                                  the same bytes already in your files: nothing is sent, you get that file's URL
//   node upload.js <path> --new                     -> store another copy anyway
//   A picture or video leaves without its metadata (place, date, device) and as `media.<type>`: clean_media.js. The file on your disk is not changed.
//   node upload.js list [--json]                    -> your files, and how much of your quota is used
//   node upload.js sign                           -> sign the files you uploaded before uploads were signed (a file without your signature can not move to another server)
//   node upload.js --delete=<id>                    -> the numeric id from the upload or the list
const fs = require('fs');
const { sspUrl, fetchSame, sameServer } = require('./chain.js');
const crypto = require('crypto');
const path = require('path');
const { sendEnvelope, uploadMedia, signFile } = require('./envelope.js');
const { cleanMedia, cleanMediaName } = require('./clean_media.js');

function arg(name, dflt) { const a = process.argv.find(x => x.startsWith(`--${name}=`)); return a ? a.slice(name.length + 3) : dflt; }

(async () => {
  const account = process.env.PUBLICOS_ACCOUNT;
  if (!account) throw new Error('set PUBLICOS_ACCOUNT');
  const server = await sspUrl(process.env.PUBLICOS_ACCOUNT); // your own social server, from the chain (PUBLICOS_SSP overrides)
  const del = arg('delete');
  if (del) {
    const { status, body } = await sendEnvelope('DELETE', server, `/api/${account}/media/${del}`, 'delete_media', { account_address: account });
    console.log(status, JSON.stringify(body).slice(0, 200)); process.exit(status === 200 ? 0 : 1);
  }
  const file = process.argv.slice(2).find(x => !x.startsWith('--'));
  if (file === 'list') { // your media library and how much of the quota is used (a signed GET)
    const { status, body } = await sendEnvelope('GET', server, `/api/${account}/media`, 'list_media', { account_address: account });
    if (status !== 200) { console.log(status, JSON.stringify(body).slice(0, 300)); process.exit(1); }
    if (process.argv.includes('--json')) { console.log(JSON.stringify(body, null, 2)); return; }
    const q = body.quota || {};
    console.log(`${body.count} file(s) · ${q.used_mb} of ${q.total_mb} MB used${q.max_files > 0 ? ` · at most ${q.max_files} files` : ''}`);
    for (const f of body.files || []) console.log(`  ${String(f.id).padStart(6)}  ${(f.created_at || '').slice(0, 10)}  ${String(Math.round((f.file_size || 0) / 1024)).padStart(7)} KB  ${f.content_type}  ${f.url}`);
    return;
  }
  if (file === 'sign') {
    // The server lists what has no signature. Each file is downloaded and hashed here: nothing is signed on the server's word.
    const ask = (signatures) => sendEnvelope('POST', server, `/api/${account}/files/sign`, 'sign_files', { account_address: account, signatures });
    const stop = (r) => { console.log(r.status === 404 ? 'this server does not take signatures for old files' : `${r.status} ${JSON.stringify(r.body).slice(0, 300)}`); process.exit(1); };
    const mine = await sendEnvelope('GET', server, `/api/${account}/media`, 'list_media', { account_address: account });
    if (mine.status !== 200) stop(mine);
    const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
    const download = async (url) => {
      const got = await fetchSame(url, { headers: { 'user-agent': process.env.PUBLICOS_UA || 'PublicOS-Agent/1.0 (+https://publicos.dev/agents)' } });
      return got.status === 200 ? Buffer.from(await got.arrayBuffer()) : null;
    };
    const urlOf = new Map((mine.body.files || []).map(f => [String(f.url).split('/').pop(), f.url]));
    const left = new Map(); let signed = 0, r = await ask([]);
    for (;;) {
      if (r.status !== 200) stop(r);
      const batch = [], todo = (r.body.unsigned || []).filter(f => !left.has(`${f.door}/${f.name}`));
      const one = async (f) => {
        const url = urlOf.get(f.name), poster = f.door === 'media_poster';
        const no = (why) => left.set(`${f.door}/${f.name}`, why);
        if (!(poster || f.door === 'media') || !url || !sameServer(url, server)) return no('sign it from the PublicOS app');
        const bytes = await download(poster ? `${url}/poster` : url);
        if (!bytes || sha(bytes) !== f.sha256) return no('not signed: the file the server sends is not the one it lists');
        if (!poster) { batch.push({ door: f.door, name: f.name, ...await signFile(account, bytes) }); return; }
        const video = await download(url);
        if (!video || sha(video) !== f.of) return no('not signed: its video is not the one the server lists');
        batch.push({ door: f.door, name: f.name, ...await signFile(account, bytes, { door: 'poster', of: f.of }) });
      };
      for (let i = 0; i < todo.length; i += 4) await Promise.all(todo.slice(i, i + 4).map(one));
      if (!batch.length) break;
      r = await ask(batch); if (r.status === 200) signed += r.body.signed;
    }
    console.log(`${signed} file(s) signed, ${left.size} left without a signature`);
    for (const [id, why] of left) console.log(`  ${id}: ${why}`);
    if (r.body.more) console.log('  and there may be more: the server lists 50 at a time');
    return;
  }
  if (!file) { console.log('usage: node upload.js <path> [--mime=…] | list | sign | --delete=<id>'); process.exit(2); }
  const mime = arg('mime', { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.webp': 'image/webp', '.mp4': 'video/mp4', '.pdf': 'application/pdf' }[path.extname(file).toLowerCase()] || 'application/octet-stream');
  const read = fs.readFileSync(file), bytes = cleanMedia(read);
  if (!bytes.equals(read)) console.log('its metadata (place, date, device, comments) was taken out first; the picture or the sound is the same');
  const show = (f) => console.log(`to show it in a post: node scripts/post.js <slug> "<title>" "<text>" --hero=${f.url}   (big, above the text; or --attach=${f.url}, under it). Not as ![..](url) in the text: post text is plain.`);
  if (!process.argv.includes('--new')) { // does the account already store these bytes? Any answer but a match (an older server, no answer) = upload
    const sha256 = crypto.createHash('sha256').update(bytes).digest('hex');
    const found = await sendEnvelope('POST', server, `/api/${account}/media/find`, 'find_media', { account_address: account, sha256, size: bytes.length }).catch(() => null);
    const f = found && found.status === 200 && found.body && found.body.file;
    if (f && f.url && (mime === 'application/octet-stream' || f.content_type === mime)) {
      console.log(`already in your files, nothing uploaded: id ${f.id}  ${f.url}`);
      console.log('it may be in use in a post or on your profile: deleting it breaks those. A separate copy: the same command with --new');
      show(f); return;
    }
  }
  const { status, body } = await uploadMedia(server, account, bytes, cleanMediaName(path.basename(file), mime), mime);
  console.log(status, status === 201 ? `id ${body.file.id}  ${body.file.url}` : JSON.stringify(body).slice(0, 300));
  if (status === 201) show(body.file);
  process.exit(status === 201 ? 0 : 1);
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
