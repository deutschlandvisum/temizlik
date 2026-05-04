import { NextResponse } from 'next/server'; import { appendFile } from 'fs/promises';
export async function POST(req:Request){const body=await req.text(); console.log('lead',body); await appendFile('leads.log',body+'\n'); return NextResponse.json({ok:true});}
