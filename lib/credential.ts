import type { CredentialRecord } from "@/data/project";
export function demoHash(input:string){let hash=2166136261;for(let i=0;i<input.length;i+=1){hash^=input.charCodeAt(i);hash=Math.imul(hash,16777619)}return 'stellar:'+((hash>>>0).toString(16).padStart(8,'0'))}
export function recordHash(record:CredentialRecord){return demoHash(record.hashInput)}
export function verifyRecord(record:CredentialRecord){const expectedHash=recordHash(record);const storedHash=record.storedHash||expectedHash;const hashMatches=expectedHash===storedHash;const verified=hashMatches&&!record.revoked;return{expectedHash,storedHash,hashMatches,verified,status:record.revoked?'Revoked':verified?record.status:'Fraud Alert'}}
