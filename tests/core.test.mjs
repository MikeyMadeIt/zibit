import test from 'node:test';import assert from 'node:assert';
import{bitsValue,signedValue,addBits,subBits,bitwise,shift,convertSteps,asciiBits}from'../assets/js/core.js';
test('values',()=>{assert.equal(bitsValue([1,0,1,0]),10);assert.equal(signedValue([1,1,1,1]),-1)});
test('add/sub carry',()=>{assert.deepEqual(addBits([0,1,1],[0,0,1]).sum,[1,0,0]);assert.equal(bitsValue(subBits([0,1,0,1],[0,0,1,1]).sum),2)});
test('bitwise/shift',()=>{assert.deepEqual(bitwise([1,0,1],[1,1,0],'AND'),[1,0,0]);assert.deepEqual(shift([1,0,1,0],'left'),[0,1,0,0])});
test('convert/ascii',()=>{assert.ok(convertSteps(13,2).length===4);assert.equal(asciiBits('A')[0].bits,'01000001')});
import{convertAll,conversionSteps,parseBase}from'../assets/js/core.js';
test('convert any pair',()=>{
  assert.equal(convertAll('101101',2)[16],'2D');
  assert.equal(convertAll('FF',16)[2],'11111111');
  assert.equal(convertAll('777',8)[16],'1FF');
  assert.equal(convertAll('377',8)[2],'11111111');
  assert.equal(convertAll('255',10)[8],'377');
  assert.equal(convertAll('2D',16)[8],'55');
  assert.equal(convertAll('0',2)[16],'0');
  assert.equal(parseBase('102',2).ok,false);
  assert.equal(parseBase('8',8).ok,false);
  assert.equal(parseBase('0xFF',16).value,255n);
});
test('conversion steps',()=>{
  assert.match(conversionSteps('101101',2,16)[0].lines.join(' '),/0010 1101/);
  assert.equal(conversionSteps('777',8,16).length,2);
  assert.match(conversionSteps('45',10,2)[0].lines.at(-1),/101101/);
  assert.match(conversionSteps('2D',16,10)[0].lines.at(-1),/= 45/);
});
