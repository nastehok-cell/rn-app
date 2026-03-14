import { FlatList } from 'react-native';
import { NavigationProp, ParamListBase } from '@react-navigation/native';
import MediaListItem from '../components/MediaListItem';
import { useState } from 'react';

interface MediaItem {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  filename: string;
  filesize: number;
  media_type: string;
  created_at: string;
}

interface HomeProps {
  navigation: NavigationProp<ParamListBase>;
}

const Home = ({ navigation }: HomeProps) => {
  const [mediaData] = useState<MediaItem[]>([
    {
      id: '8',
      title: 'Picture 1',
      description: 'This is a placeholder picture.',
      thumbnail: 'https://placehold.co/320x240?text=Thumb1&fontsize=20',
      filename: 'https://placehold.co/1200x800?text=Pic1&fontsize=120',
      filesize: 170469,
      media_type: 'image/jpeg',
      created_at: '2024-01-07T20:49:34.000Z',
    },
    {
      id: '9',
      title: 'Pic 2',
      description: '',
      thumbnail: 'https://placehold.co/320x240?text=Thumb2&fontsize=20',
      filename: 'https://placehold.co/800x600?text=Pic2&fontsize=72',
      filesize: 1002912,
      media_type: 'image/jpeg',
      created_at: '2024-01-07T21:32:27.000Z',
    },
    {
      id: '17',
      title: 'Bunny',
      description: 'Butterflies fly around the bunny.',
      thumbnail: 'https://placehold.co/320x240?text=Thumb3&fontsize=20',
      filename: 'http://distribution.bbb3d.renderfarming.net/video/mp4/bbb_sunflower_1080p_60fps_normal.mp4',
      filesize: 1236616,
      media_type: 'video/mp4',
      created_at: '2024-01-07T20:48:13.000Z',
    },
  ]);

  return (
    <FlatList
      data={mediaData}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <MediaListItem 
          item={item} 
          navigation={navigation}
        />
      )}
    />
  );
};

export default Home;