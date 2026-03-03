import fs from 'fs';
import yaml from 'js-yaml';

export async function createManifests(k8sApi, path) {
      const manifestText = fs.readFileSync(path, 'utf8');
      const docs = yaml.loadAll(manifestText);
        for (const doc of docs) {
          if (!doc || !doc.kind) continue;
          try {
            await k8sApi.create(doc);
          } catch (err) {
            //throw err;
          }
        }
}

export async function deleteManifests(k8sApi, path) {
      const manifestText = fs.readFileSync(path, 'utf8');
      const docs = yaml.loadAll(manifestText);
        for (const doc of docs) {
          if (!doc || !doc.kind) continue;
          try {
            await k8sApi.delete(doc);
          } catch (err) {
            //throw err;
          }
        }
}
