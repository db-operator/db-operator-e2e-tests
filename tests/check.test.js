import { expect } from 'chai';
import * as k8s from '@kubernetes/client-node';
import '../helpers/kube.js';
import { createManifests, deleteManifests } from '../helpers/kube.js';

const manifests = './manifests/dbinstances/postgres.yaml';

const kc = new k8s.KubeConfig()
kc.loadFromDefault();
const k8sApi = k8s.KubernetesObjectApi.makeApiClient(kc);

describe('Test DbInstances', () => {
  describe('Test the creation of a PosgreSQL instance', () => {
    before('Create a DbInstance resource from a YAML manifest', async () => {
      await createManifests(k8sApi, manifests);
    });
    
    it('DbInstance should become ready', async function() {
      this.retries(5);
      
      let ready = false;
      const dbinstance = {
        apiVersion: "kinda.rocks/v1beta1",
        kind: "DbInstance",
        metadata: {
          name: "postgres",
        },
      }

      for (let i = 0; i < 30; i++) {
        const res = await k8sApi.read(dbinstance);
        ready = res.body?.status?.status === true;
        if (ready) break;
        await new Promise(r => setTimeout(r, 100));
      }
      const res = await k8sApi.read(dbinstance)
      expect(res.status.status).to.equal(true);

    });
    
    
    after('Cleanup after the test', async () => {
      await deleteManifests(k8sApi, manifests);
    });
  });
});


