import React, { memo, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ListRenderItem,
} from 'react-native';
import { Category, Show } from '../types';
import ShowCard from './ShowCard';

interface CategoryCarouselProps {
  category: Category;
  shows: Show[];
  onShowPress: (showId: string) => void;
}

const CategoryCarousel: React.FC<CategoryCarouselProps> = memo(
  ({ category, shows, onShowPress }) => {
    const renderShow: ListRenderItem<Show> = useCallback(
      ({ item }) => (
        <ShowCard show={item} onPress={onShowPress} />
      ),
      [onShowPress]
    );

    const keyExtractor = useCallback((item: Show) => item.id, []);

    if (shows.length === 0) {
      return null;
    }

    return (
      <View style={styles.container}>
        <Text style={styles.categoryTitle}>{category.name}</Text>
        <FlatList
          data={shows}
          renderItem={renderShow}
          keyExtractor={keyExtractor}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.carouselContent}
          snapToInterval={162} // 150 (width) + 12 (marginRight)
          decelerationRate="fast"
          pagingEnabled={false}
        />
      </View>
    );
  }
);

CategoryCarousel.displayName = 'CategoryCarousel';

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  categoryTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
    paddingHorizontal: 16,
  },
  carouselContent: {
    paddingHorizontal: 16,
  },
});

export default CategoryCarousel;

