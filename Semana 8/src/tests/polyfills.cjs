const { TextEncoder, TextDecoder } = require('node:util');
const { ReadableStream, WritableStream, TransformStream } = require('node:stream/web');
const { BroadcastChannel } = require('node:worker_threads');
const { Blob, File } = require('node:buffer');
Object.assign(globalThis, { TextEncoder, TextDecoder, ReadableStream, WritableStream, TransformStream, Blob, File, BroadcastChannel });
const { fetch, Headers, Request, Response, FormData } = require('undici');
Object.assign(globalThis, { fetch, Headers, Request, Response, FormData });
