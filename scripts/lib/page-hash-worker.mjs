// page-hash 的 worker 分片入口：workerData = { distDir, files[], domain }，postMessage 回传 hashPage 结果数组
import { workerData, parentPort } from 'node:worker_threads';
import { hashPage } from './page-hash.mjs';

parentPort.postMessage(workerData.files.map((f) => hashPage(workerData.distDir, f, workerData.domain)));
