import React, { useCallback } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Text,
  SafeAreaView,
  ListRenderItem,
} from 'react-native';
import { useCategories } from '../hooks/useCategories';
import { useShows } from '../hooks/useShows';
import CategoryCarousel from '../components/CategoryCarousel';
import { Category } from '../types';
import { HomeScreenProps } from '../types/navigation';

interface CategoryItemProps {
  category: Category;
  onShowPress: (showId: string) => void;
}

// Separate component to properly use hooks
const CategoryItem: React.FC<CategoryItemProps> = ({ category, onShowPress }) => {
  const { shows, loading, error } = useShows(category.id);

  if (loading) {
    return (
      <View style={styles.categoryLoadingContainer}>
        <ActivityIndicator size="small" color="#fff" />
      </View>
    );
  }

  if (error || shows.length === 0) {
    return null;
  }

  return (
    <CategoryCarousel
      category={category}
      shows={shows}
      onShowPress={onShowPress}
    />
  );
};

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const { categories, loading: categoriesLoading, error: categoriesError } = useCategories();

  const handleShowPress = useCallback(
    (showId: string) => {
      navigation.navigate('ShowDetail', { showId });
    },
    [navigation]
  );

  const renderCategory: ListRenderItem<Category> = useCallback(
    ({ item }) => (
      <CategoryItem category={item} onShowPress={handleShowPress} />
    ),
    [handleShowPress]
  );

  const keyExtractor = useCallback((item: Category) => item.id, []);

  if (categoriesLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#fff" />
          <Text style={styles.loadingText}>Cargando categorías...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (categoriesError) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>
            Error al cargar las categorías: {categoriesError.message}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={categories}
        renderItem={renderCategory}
        keyExtractor={keyExtractor}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  listContent: {
    paddingVertical: 16,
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
  categoryLoadingContainer: {
    height: 250,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
});

export default HomeScreen;

