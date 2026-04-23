import { Image } from 'expo-image';
import { StyleSheet, Linking } from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function HomeScreen() {
  const handleWhatsAppPress = () => {
    // 234 is the country code for Nigeria, which is required for the wa.me link to work properly
    const phoneNumber = '2348165462212';
    const message = 'Hello! Let us be partners on this journey.';
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    Linking.openURL(url);
  };

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#4f7b89', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Hello!</ThemedText>
        <HelloWave />
      </ThemedView>
      
      <ThemedView style={styles.stepContainer}>
        <ThemedText>
          My name is Ekun Tomisin, a beginner software developer 😲
        </ThemedText>
      </ThemedView>
      
      <ThemedView style={styles.stepContainer}>
        <ThemedText>
          And this is my introduction to{' '}
          <ThemedText style={{ color: 'red', fontWeight: 'bold' }}>
            react native
          </ThemedText>
        </ThemedText>
      </ThemedView>
      
      <ThemedView style={styles.stepContainer}>
        <ThemedText>
          This page would be further designed as my introduction to this goes on
        </ThemedText>
      </ThemedView>
      
      <ThemedView style={styles.stepContainer}>
        <ThemedText>
          Contact me on my whatsapp number{' '}
          <ThemedText 
            type="defaultSemiBold" 
            style={{ color: '#25D366', textDecorationLine: 'underline' }} 
            onPress={handleWhatsAppPress}
          >
            08165462212
          </ThemedText>{' '}
          - with an introduction to be partners on this journey
        </ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});