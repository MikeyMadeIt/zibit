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
import{readings,signedFromPattern,placeValues,parseEntry,rangeFor}from'../assets/js/core.js';
test('register 32-bit signed edges',()=>{
  assert.equal(readings(0xFFFFFFFFn,32).unsigned,4294967295n);
  assert.equal(readings(0xFFFFFFFFn,32).signed,-1n);
  assert.equal(signedFromPattern(0x80000000n,32),-2147483648n);
  assert.equal(signedFromPattern(0x7FFFFFFFn,32),2147483647n);
  assert.equal(readings(42n,8).binaryGrouped,'0010 1010');
  assert.equal(readings(42n,8).hex,'2A');
  assert.deepEqual(placeValues(4,true),[-8n,4n,2n,1n]);
  assert.deepEqual(rangeFor(8,true),{min:-128n,max:127n});
});
test('entry parsing validation',()=>{
  assert.equal(parseEntry('-5',8,true,10).pattern,251n);
  assert.equal(parseEntry('-5',8,false,10).ok,false);
  assert.equal(parseEntry('256',8,false,10).error,'range');
  assert.equal(parseEntry('0x2A',8,false,16).pattern,42n);
  assert.equal(parseEntry('GG',8,false,16).error,'digits');
  assert.equal(parseEntry('',8,false,10).error,'empty');
});
import{convertAll as ca2,conversionSteps as cs2}from'../assets/js/core.js';
test('all conversion pairs round-trip',()=>{
  for(const from of [2,8,10,16])for(const to of [2,8,10,16]){
    const shown=ca2('255',10)[from];
    assert.equal(ca2(shown,from)[to],ca2('255',10)[to],`${from}->${to}`);
    assert.ok(cs2(shown,from,to).length>=1);
  }
});
test('arithmetic and logic generators math',()=>{
  assert.equal(bitsValue(addBits([1,1,1],[0,0,1]).sum),0); // wraps 4-bit? 7+1=8 -> 000 with carry
  assert.equal(addBits([1,1,1],[0,0,1]).overflow,1);
  assert.deepEqual(bitwise([1,1,0],[1,0,1],'XOR'),[0,1,1]);
  assert.equal(signedValue([1,0,0,0]),-8);
});
