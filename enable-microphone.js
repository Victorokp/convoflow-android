const fs = require('fs');
const path = 'android/app/src/main/AndroidManifest.xml';
if (!fs.existsSync(path)) throw new Error(`Missing ${path}; run npx cap add android first.`);
let xml = fs.readFileSync(path, 'utf8');
const permission = '<uses-permission android:name="android.permission.RECORD_AUDIO" />';
if (!xml.includes(permission)) {
  xml = xml.replace(/<manifest([^>]*)>/, `<manifest$1>\n    ${permission}`);
  fs.writeFileSync(path, xml);
}
