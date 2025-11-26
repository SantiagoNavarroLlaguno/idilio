import React, { memo, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  ImageStyle,
  ImageErrorEventData,
  NativeSyntheticEvent,
} from 'react-native';
import { Show } from '../types';

interface ShowCardProps {
  show: Show;
  onPress: (showId: string) => void;
}

const ShowCard: React.FC<ShowCardProps> = memo(({ show, onPress }) => {
  const [imageError, setImageError] = useState(false);

  const handlePress = () => {
    onPress(show.id);
  };

  const handleImageError = (error: NativeSyntheticEvent<ImageErrorEventData>) => {
    console.warn('Error loading image for show:', show.title, error.nativeEvent.error);
    setImageError(true);
  };

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={handlePress}
      activeOpacity={0.7}
    >
      <View style={styles.imageContainer}>
        {!imageError ? (
          <Image
            source={{ uri: show.poster_url }}
            style={styles.poster}
            resizeMode="cover"
            onError={handleImageError}
          />
        ) : (
          <View style={styles.placeholderContainer}>
            <Text style={styles.placeholderText}>📺</Text>
          </View>
        )}
      </View>
      <Text style={styles.title} numberOfLines={2}>
        {show.title}
      </Text>
    </TouchableOpacity>
  );
});

ShowCard.displayName = 'ShowCard';

const styles = StyleSheet.create({
  container: {
    width: 150,
    marginRight: 12,
  },
  imageContainer: {
    width: 150,
    height: 200,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#2a2a2a',
    marginBottom: 8,
  },
  poster: {
    width: '100%',
    height: '100%',
  } as ImageStyle,
  title: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
  },
  placeholderContainer: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#3a3a3a',
  },
  placeholderText: {
    fontSize: 48,
  },
});

export default ShowCard;

