import { createNativeStackNavigator } from "@react-navigation/native-stack";
import VideoPlayerScreen from "../screens/VideoPlayerScreen";
import WebViewScreen from "../screens/WebViewScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="WebView" component={WebViewScreen} />
      <Stack.Screen name="Video" component={VideoPlayerScreen} />
    </Stack.Navigator>
  );
}
