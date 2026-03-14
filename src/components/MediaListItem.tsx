import { TouchableOpacity, Image, Text, StyleSheet } from 'react-native';
import { NavigationProp, ParamListBase } from '@react-navigation/native';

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

interface MediaListItemProps {
  item: MediaItem;
  navigation: NavigationProp<ParamListBase>;
}

const MediaListItem = ({ item, navigation }: MediaListItemProps) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => {
        navigation.navigate('Single', { file: item });
      }}
    >
      <Image 
        source={{ uri: item.thumbnail }} 
        style={styles.thumbnail}
      />
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.description}>{item.description}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    alignItems: 'center',
  },
  thumbnail: {
    width: 80,
    height: 80,
    marginRight: 10,
    borderRadius: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    flex: 1,
  },
  description: {
    fontSize: 12,
    color: '#666',
  },
});

export default MediaListItem;