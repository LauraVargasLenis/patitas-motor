const assert=require('node:assert/strict');
const {simular,promedio}=require('../src/simulacion');
const r=simular();
assert.deepEqual(r.map(t=>t.mascota),['Toby','Luna','Kira','Rocky','Max','Simón','Nala']);
assert.deepEqual(r.map(t=>t.espera),[0,10,15,0,75,80,80]);
assert.equal(promedio(r,'Urgencia'),25/3);
assert.equal(promedio(r,'General'),235/4);
assert.deepEqual(simular([]),[]);
console.log('OK');
