import mongoose from 'mongoose';
import { MockModel } from './dbMock';

export function getWrappedModel(modelName: string, mongooseModel: any): any {
  const mockModel = new MockModel(modelName);
  
  const handler = {
    get(target: any, prop: string) {
      // Check if Mongoose connection is fully open (readyState === 1)
      const isMongooseConnected = mongoose.connection.readyState === 1;
      const activeModel = isMongooseConnected ? mongooseModel : mockModel;
      
      const value = activeModel[prop];
      if (typeof value === 'function') {
        return value.bind(activeModel);
      }
      return value;
    }
  };
  
  return new Proxy({}, handler);
}
