import { Video } from 'expo-av';
import { View } from 'react-native';

export default function VideoPlayerScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: 'black' }}>
      <Video
        source={{
          uri: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
        }}
        useNativeControls
        resizeMode="contain"
        style={{ flex: 1 }}
        shouldPlay
      />
    </View>
  );
}
