import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import * as api from '../index.mjs';
test('public package source and dependency boundary',()=>{const unit=api.raise("export const x=<div>Hello</div>;",{filename:'public-example.jsx'});assert.equal(unit.dialect,"jsx");assert.equal(unit.source,"export const x=<div>Hello</div>;");});
