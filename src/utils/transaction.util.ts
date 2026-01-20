import { Connection } from 'mongoose';

export const startSession = async (connection: Connection) => {
  const session = await connection.startSession();
  session.startTransaction();
  return session;
};

export const commitTransaction = async (session: any) => {
  await session.commitTransaction();
  session.endSession();
};

export const abortTransaction = async (session: any) => {
  await session.abortTransaction();
  session.endSession();
};