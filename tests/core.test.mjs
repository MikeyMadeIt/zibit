import test from 'node:test';import assert from 'node:assert';
import{bitsValue,signedValue,addBits,subBits,bitwise,shift,convertSteps,asciiBits}from'../assets/js/core.js';
test('values',()=>{assert.equal(bitsValue([1,0,1,0]),10);assert.equal(signedValue([1,1,1,1]),-1)});
test('add/sub carry',()=>{assert.deepEqual(addBits([0,1,1],[0,0,1]).sum,[1,0,0]);assert.equal(bitsValue(subBits([0,1,0,1],[0,0,1,1]).sum),2)});
test('bitwise/shift',()=>{assert.deepEqual(bitwise([1,0,1],[1,1,0],'AND'),[1,0,0]);assert.deepEqual(shift([1,0,1,0],'left'),[0,1,0,0])});
test('convert/ascii',()=>{assert.ok(convertSteps(13,2).length===4);assert.equal(asciiBits('A')[0].bits,'01000001')});
