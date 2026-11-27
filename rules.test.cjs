"use strict";
const {test}=require("node:test"),assert=require("node:assert/strict");
const {rows,session}=require("./handoff.js");
test("Each fictional record has unique ID, observation and next step",()=>{assert.equal(new Set(rows.map(r=>r.id)).size,3);assert(rows.every(r=>/^DEMO-/.test(r.id)&&r.observation&&r.next))});
test("Named owner can accept; receipt is not acceptance",()=>{const s=session(()=>"2026-01-01T18:00:00Z");const before=s.record("DEMO-101","receipt");assert.equal(before.kind,"receipt");const accepted=s.record("DEMO-101","accepted");assert.equal(accepted.who,"Night mechanical lead");assert.equal(s.events().length,2);assert.throws(()=>s.record("DEMO-101","receipt"));assert.throws(()=>s.record("DEMO-101","accepted"))});
test("Missing ownership stays missing after readback",()=>{const s=session();s.record("DEMO-102","receipt");assert.throws(()=>s.record("DEMO-102","accepted"));assert.equal(s.item("DEMO-102").owner,null)});
test("Operational hold cannot be released even with named owner",()=>{const s=session();s.record("DEMO-103","receipt");for(const k of ["accepted","release","close"])assert.throws(()=>s.record("DEMO-103",k));assert.equal(s.item("DEMO-103").condition,"hold")});
test("Brief and prompt preserve source facts; new session starts clean",()=>{const s=session();s.record("DEMO-101","accepted");for(const v of [s.brief(),s.prompt()])for(const expected of ["DEMO-101","DEMO-102","DEMO-103","Hold active","UNASSIGNED","Accepted next step"])assert.ok(v.includes(expected));assert.throws(()=>s.record("bogus","receipt"));assert.deepEqual(session().events(),[])});

