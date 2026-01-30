import sharp from 'sharp';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Image upload and cropping utility
export const processImage = async (inputPath, type = 'project') => {
  try {
    // Define dimensions based on type
    const dimensions = {
      project: { width: 450, height: 350 },
      client: { width: 300, height: 300 }
    };

    const { width, height } = dimensions[type] || dimensions.project;
    const filename = path.basename(inputPath, path.extname(inputPath));
    const outputFilename = `${filename}-processed.webp`;
    const outputPath = path.join(path.dirname(inputPath), outputFilename);

    await sharp(inputPath)
      .resize(width, height, {
        fit: 'cover',
        position: 'center'
      })
      .webp({ quality: 80 })
      .toFile(outputPath);

    // Delete original file
    try {
      await fs.unlink(inputPath);
    } catch (error) {
      console.log('Original file deletion skipped');
    }

    return outputFilename;
  } catch (error) {
    throw new Error(`Image processing failed: ${error.message}`);
  }
};

// Delete file utility
export const deleteFile = async (filename) => {
  try {
    const uploadsDir = path.join(__dirname, '../uploads');
    const filePath = path.join(uploadsDir, filename);
    await fs.unlink(filePath);
  } catch (error) {
    console.error(`Error deleting file: ${error.message}`);
  }
};

// Get image URL for database storage
export const getImageUrl = (filename) => {
  if (!filename) return null;
  const baseUrl = process.env.API_URL || 'http://localhost:5000';
  return `${baseUrl}/uploads/${filename}`;
};
