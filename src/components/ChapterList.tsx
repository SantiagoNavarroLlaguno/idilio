import React, { memo, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ListRenderItem,
} from 'react-native';
import { Chapter } from '../types';

interface ChapterListProps {
  chapters: Chapter[];
}

interface ChapterItemProps {
  chapter: Chapter;
  index: number;
}

const ChapterItem: React.FC<ChapterItemProps> = memo(({ chapter, index }) => {
  return (
    <View style={styles.chapterItem}>
      <View style={styles.chapterNumber}>
        <Text style={styles.chapterNumberText}>{chapter.chapter_number}</Text>
      </View>
      <Text style={styles.chapterTitle}>{chapter.title}</Text>
    </View>
  );
});

ChapterItem.displayName = 'ChapterItem';

const ChapterList: React.FC<ChapterListProps> = memo(({ chapters }) => {
  const renderChapter: ListRenderItem<Chapter> = useCallback(
    ({ item, index }) => <ChapterItem chapter={item} index={index} />,
    []
  );

  const keyExtractor = useCallback((item: Chapter) => item.id, []);

  if (chapters.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No hay capítulos disponibles</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={chapters}
      renderItem={renderChapter}
      keyExtractor={keyExtractor}
      contentContainerStyle={styles.listContent}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
    />
  );
});

ChapterList.displayName = 'ChapterList';

const styles = StyleSheet.create({
  listContent: {
    padding: 16,
  },
  chapterItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#2a2a2a',
    borderRadius: 8,
  },
  chapterNumber: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#4a4a4a',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  chapterNumberText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  chapterTitle: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
  },
  separator: {
    height: 8,
  },
  emptyContainer: {
    padding: 32,
    alignItems: 'center',
  },
  emptyText: {
    color: '#888',
    fontSize: 16,
  },
});

export default ChapterList;

