import { useEffect } from 'react'
import { View } from 'react-native'
import { Button } from 'react-native-paper'
import { WebView } from 'react-native-webview'
import {
  setupNotifications,
  triggerNotification
} from '../services/notifications'

export default function WebViewScreen ({ navigation }) {
  useEffect(() => {
    setupNotifications().then(() => console.log('Notifications ready'))
  }, [])

  return (
    <View style={{ flex: 1 }}>
      <WebView
        source={{ uri: 'https://example.com' }}
        onLoadEnd={() =>
          triggerNotification('WebView Loaded', 'Website finished loading')
        }
      />

      <View style={{ padding: 16, gap: 10 }}>
        <Button
          mode='contained'
          onPress={() =>
            triggerNotification('Button One', 'First notification triggered')
          }
        >
          Trigger Notification 1
        </Button>

        <Button
          mode='outlined'
          onPress={() =>
            triggerNotification('Button Two', 'Second notification triggered')
          }
        >
          Trigger Notification 2
        </Button>

        <Button onPress={() => navigation.navigate('Video')}>
          Go To Video Player
        </Button>
      </View>
    </View>
  )
}
