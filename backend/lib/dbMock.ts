import fs from 'fs';
import path from 'path';

const DB_FILE = path.join(process.cwd(), 'db.json');

export function readDb(): any {
  if (!fs.existsSync(DB_FILE)) {
    const initialDb = {
      User: [],
      Product: [],
      Category: [],
      Blog: [],
      Contact: [],
      Order: []
    };
    try {
      fs.writeFileSync(DB_FILE, JSON.stringify(initialDb, null, 2), 'utf8');
    } catch (e) {
      console.error('Error creating initial db.json', e);
    }
    return initialDb;
  }
  try {
    const data = fs.readFileSync(DB_FILE, 'utf8');
    return JSON.parse(data);
  } catch (e) {
    console.error('Error reading db.json, returning empty', e);
    return {
      User: [],
      Product: [],
      Category: [],
      Blog: [],
      Contact: [],
      Order: []
    };
  }
}

export function writeDb(data: any) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf8');
  } catch (e) {
    console.error('Error writing db.json', e);
  }
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}

class MockQuery {
  public data: any[];
  
  constructor(data: any[]) {
    this.data = data;
  }
  
  sort(sortOptions: any) {
    if (typeof sortOptions === 'object') {
      const keys = Object.keys(sortOptions);
      this.data.sort((a, b) => {
        for (const key of keys) {
          const dir = sortOptions[key];
          const valA = a[key];
          const valB = b[key];
          if (valA < valB) return dir === 1 ? -1 : 1;
          if (valA > valB) return dir === 1 ? 1 : -1;
        }
        return 0;
      });
    }
    return this;
  }
  
  select(fields: string) {
    if (fields === '-password') {
      this.data = this.data.map(item => {
        const copy = { ...item };
        delete copy.password;
        return copy;
      });
    }
    return this;
  }
  
  async exec() {
    return this.data;
  }
  
  then(onfulfilled?: any, onrejected?: any) {
    return Promise.resolve(this.data).then(onfulfilled, onrejected);
  }
}

export class MockSingleQuery {
  public data: any;
  
  constructor(data: any) {
    this.data = data;
  }
  
  select(fields: string) {
    if (this.data && fields === '-password') {
      const copy = { ...this.data };
      delete copy.password;
      this.data = copy;
    }
    return this;
  }
  
  async exec() {
    return this.data;
  }
  
  then(onfulfilled?: any, onrejected?: any) {
    return Promise.resolve(this.data).then(onfulfilled, onrejected);
  }
}

export class MockModel {
  private collectionName: string;
  
  constructor(collectionName: string) {
    this.collectionName = collectionName;
  }
  
  private getCollection(): any[] {
    const db = readDb();
    if (!db[this.collectionName]) {
      db[this.collectionName] = [];
      writeDb(db);
    }
    return db[this.collectionName];
  }
  
  private saveCollection(items: any[]) {
    const db = readDb();
    db[this.collectionName] = items;
    writeDb(db);
  }
  
  find(filter: any = {}) {
    let items = this.getCollection();
    
    if (Object.keys(filter).length > 0) {
      items = items.filter(item => {
        for (const key in filter) {
          const filterVal = filter[key];
          
          if (filterVal instanceof RegExp) {
            if (!item[key] || !filterVal.test(item[key])) return false;
          } else if (typeof filterVal === 'object' && filterVal !== null) {
            if (filterVal.$regex) {
              const regex = new RegExp(filterVal.$regex, filterVal.$options || '');
              if (!item[key] || !regex.test(item[key])) return false;
            } else if (filterVal.$or) {
              const matchesOr = filterVal.$or.some((subFilter: any) => {
                const subKey = Object.keys(subFilter)[0];
                const subVal = subFilter[subKey];
                if (subVal && subVal.$regex) {
                  const regex = new RegExp(subVal.$regex, subVal.$options || '');
                  return item[subKey] && regex.test(item[subKey]);
                }
                return item[subKey] === subVal;
              });
              if (!matchesOr) return false;
            }
          } else {
            if (item[key] !== filterVal) return false;
          }
        }
        return true;
      });
    }
    
    return new MockQuery(items);
  }
  
  findOne(filter: any = {}) {
    const itemsQuery = this.find(filter);
    const data = itemsQuery.data;
    return new MockSingleQuery(data.length > 0 ? data[0] : null);
  }
  
  findById(id: string) {
    const items = this.getCollection();
    const found = items.find(item => (item._id || item.id) === id);
    return new MockSingleQuery(found || null);
  }
  
  async create(data: any) {
    const items = this.getCollection();
    const newItem = {
      _id: generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...data
    };
    items.push(newItem);
    this.saveCollection(items);
    return newItem;
  }
  
  async deleteMany(filter: any = {}) {
    if (Object.keys(filter).length === 0) {
      this.saveCollection([]);
    } else {
      let items = this.getCollection();
      items = items.filter(item => {
        for (const key in filter) {
          if (item[key] === filter[key]) return false;
        }
        return true;
      });
      this.saveCollection(items);
    }
    return { deletedCount: 1 };
  }
  
  async findByIdAndUpdate(id: string, updateData: any, options: any = {}) {
    const items = this.getCollection();
    const idx = items.findIndex(item => (item._id || item.id) === id);
    if (idx === -1) return null;
    
    const actualUpdates = updateData && updateData.$set ? updateData.$set : updateData;
    
    const updatedItem = {
      ...items[idx],
      ...actualUpdates,
      updatedAt: new Date().toISOString()
    };
    items[idx] = updatedItem;
    this.saveCollection(items);
    return updatedItem;
  }
  
  async findByIdAndDelete(id: string) {
    const items = this.getCollection();
    const idx = items.findIndex(item => (item._id || item.id) === id);
    if (idx === -1) return null;
    
    const deleted = items[idx];
    items.splice(idx, 1);
    this.saveCollection(items);
    return deleted;
  }

  async deleteOne(filter: any = {}) {
    const items = this.getCollection();
    const idx = items.findIndex(item => {
      for (const key in filter) {
        if (item[key] !== filter[key]) return false;
      }
      return true;
    });
    if (idx !== -1) {
      items.splice(idx, 1);
      this.saveCollection(items);
    }
    return { deletedCount: idx !== -1 ? 1 : 0 };
  }
}
