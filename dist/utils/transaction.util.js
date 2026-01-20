"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.abortTransaction = exports.commitTransaction = exports.startSession = void 0;
const startSession = async (connection) => {
    const session = await connection.startSession();
    session.startTransaction();
    return session;
};
exports.startSession = startSession;
const commitTransaction = async (session) => {
    await session.commitTransaction();
    session.endSession();
};
exports.commitTransaction = commitTransaction;
const abortTransaction = async (session) => {
    await session.abortTransaction();
    session.endSession();
};
exports.abortTransaction = abortTransaction;
