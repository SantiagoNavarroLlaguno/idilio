import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  Image,
  SafeAreaView,
  ImageErrorEventData,
  NativeSyntheticEvent,
} from 'react-native';
import { useShowDetail } from '../hooks/useShowDetail';
import ChapterList from '../components/ChapterList';
import { ShowDetailScreenProps } from '../types/navigation';

const ShowDetailScreen: React.FC<ShowDetailScreenProps> = ({ route }) => {
  const { showId } = route.params;
  const { show, loading, error } = useShowDetail(showId);
  const [imageError, setImageError] = useState(false);

  const handleImageError = (error: NativeSyntheticEvent<ImageErrorEventData>) => {
    console.warn('Error loading poster image:', error.nativeEvent.error);
    setImageError(true);
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#fff" />
          <Text style={styles.loadingText}>Cargando detalles...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error || !show) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>
            {error
              ? `Error al cargar el show: ${error.message}`
              : 'Show no encontrado'}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.posterContainer}>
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
              <Text style={styles.placeholderTitle}>{show.title}</Text>
            </View>
          )}
        </View>

        <View style={styles.content}>
          <Text style={styles.title}>{show.title}</Text>

          <View style={styles.synopsisContainer}>
            <Text style={styles.synopsisLabel}>Sinopsis</Text>
            <Text style={styles.synopsis}>{show.synopsis}</Text>
          </View>

          <View style={styles.chaptersContainer}>
            <Text style={styles.chaptersLabel}>Capítulos</Text>
            <ChapterList chapters={show.chapters} />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#fff',
    marginTop: 12,
    fontSize: 16,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  errorText: {
    color: '#ff4444',
    fontSize: 16,
    textAlign: 'center',
  },
  posterContainer: {
    width: '100%',
    height: 400,
    backgroundColor: '#2a2a2a',
  },
  poster: {
    width: '100%',
    height: '100%',
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
  },
  synopsisContainer: {
    marginBottom: 24,
  },
  synopsisLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 8,
  },
  synopsis: {
    fontSize: 16,
    color: '#ccc',
    lineHeight: 24,
  },
  chaptersContainer: {
    marginTop: 8,
  },
  chaptersLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 12,
    paddingHorizontal: 16,
  },
  placeholderContainer: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
  },
  placeholderText: {
    fontSize: 64,
    marginBottom: 16,
  },
  placeholderTitle: {
    fontSize: 20,
    color: '#fff',
    fontWeight: '600',
    textAlign: 'center',
    paddingHorizontal: 16,
  },
});

export default ShowDetailScreen;

