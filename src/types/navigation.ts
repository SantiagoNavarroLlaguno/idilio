import { StackScreenProps } from '@react-navigation/stack';

export type RootStackParamList = {
  Home: undefined;
  ShowDetail: {
    showId: string;
  };
};

export type HomeScreenProps = StackScreenProps<RootStackParamList, 'Home'>;
export type ShowDetailScreenProps = StackScreenProps<RootStackParamList, 'ShowDetail'>;

