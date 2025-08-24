import fs from 'fs';
import path from 'path';

export const readFile = (filePath) => {
  return fs.readFileSync(path.resolve(filePath), 'utf8');
};

export const writeFile = (filePath, data) => {
  fs.writeFileSync(path.resolve(filePath), data, 'utf8');
};

export const deleteFile = (filePath) => {
  fs.unlinkSync(path.resolve(filePath));
};
