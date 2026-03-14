import { View, Text, Image, StyleSheet } from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { Video } from 'expo-video';

interface SingleProps {
  route: RouteProp<any, any>;
}

const Single = ({ route }: SingleProps) => {
  const file = route.params?.file;

  if (!file) {
    return (
      <View style={styles.container}>
        <Text>No file selected</Text>
      </View>
    );
  }

  const isVideo = file.type === 'video' || file.filename?.endsWith('.mp4');

  return (
    <View style={styles.container}>
      {isVideo ? (
        <Video
          source={{ uri: file.filename }}
          style={styles.media}
          useNativeControls
          resizeMode="contain"
        />
      ) : (
        <Image 
          source={{ uri: file.filename }}
          style={styles.media}
        />
      )}
      <Text style={styles.title}>{file.title}</Text>
      <Text style={styles.description}>{file.description}</Text>
      <Text style={styles.size}>Size: {file.filesize}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  media: {
    width: '100%',
    height: 300,
    resizeMode: 'contain',
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  size: {
    fontSize: 12,
    color: '#999',
  },
});

export default Single;