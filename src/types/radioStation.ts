export interface RadioStation {
  id: string;
  name: string;
  frequency?: string;
  city?: string;
  state?: string;
  genre?: string;
  streamUrl?: string;
  homepage?: string;
  featured?: boolean;
}