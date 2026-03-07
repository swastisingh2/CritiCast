import React, { useState } from 'react';
import { View, Text, StyleSheet, Modal, Pressable } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { ReviewInput } from '../components';
import { useMovie } from '../hooks/useMovies';
import { useUIStore } from '../store/useUIStore';
import { colors } from '../theme';
import { hapticSuccess } from '../utils/haptics';

export function WriteReviewScreen() {
  const route = useRoute();
  const navigation = useNavigation<any>();
  const movieId = (route.params as { movieId?: string } | undefined)?.movieId ?? '';
  const { data: movie } = useMovie(movieId);
  const setWriteReviewModal = useUIStore((s) => s.setWriteReviewModal);

  const [rating, setRating] = useState(0);
  const [text, setText] = useState('');
  const [spoilers, setSpoilers] = useState(false);
  const [warning, setWarning] = useState<string | undefined>();

  const handleSubmit = () => {
    if (rating === 0) {
      setWarning('Please select a rating.');
      return;
    }
    hapticSuccess();
    setWriteReviewModal(false);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <ReviewInput
        rating={rating}
        onRatingChange={setRating}
        text={text}
        onTextChange={setText}
        spoilers={spoilers}
        onSpoilersChange={setSpoilers}
        onSubmit={handleSubmit}
        submitLabel="Submit Review"
        warning={warning}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
