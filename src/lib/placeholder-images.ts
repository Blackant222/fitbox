
import data from './placeholder-images.json';

export type ImagePlaceholderData = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

export const placeholderImages: ImagePlaceholderData[] = data.placeholderImages;

export const getImage = (id: string): ImagePlaceholderData | undefined => {
    return placeholderImages.find(p => p.id === id);
}
