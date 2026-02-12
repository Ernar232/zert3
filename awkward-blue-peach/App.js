import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  SafeAreaView, 
  ScrollView, 
  View, 
  TextInput, 
  Image, 
  Button, 
  Alert 
} from 'react-native';

export default function App() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = () => {
    if (name && email) {
      Alert.alert(
        'Тіркелу сәтті!',
        `Аты-жөні: ${name}\nЭлектрондық пошта: ${email}`,
        [{ text: 'ОК', onPress: () => console.log('OK басылды') }]
      );
    } else {
      Alert.alert('Қате', 'Барлық өрістерді толтырыңыз!');
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    Alert.alert('Тазартылды', 'Барлық өрістер тазартылды');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header with Image */}
        <View style={styles.header}>
          <Image
            source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
            style={styles.logo}
          />
          <Text style={styles.title}>React Native қолданбасы</Text>
          <Text style={styles.subtitle}>Компоненттермен танысу</Text>
        </View>

        {/* Form Section */}
        <View style={styles.formContainer}>
          <Text style={styles.label}>Аты-жөніңіз:</Text>
          <TextInput
            style={styles.input}
            placeholder="Аты-жөніңізді енгізіңіз"
            value={name}
            onChangeText={setName}
          />

          <Text style={styles.label}>Электрондық пошта:</Text>
          <TextInput
            style={styles.input}
            placeholder="email@example.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          {/* Buttons */}
          <View style={styles.buttonContainer}>
            <View style={styles.button}>
              <Button
                title="Жіберу"
                onPress={handleSubmit}
                color="#4CAF50"
              />
            </View>
            <View style={styles.button}>
              <Button
                title="Тазарту"
                onPress={handleReset}
                color="#f44336"
              />
            </View>
          </View>
        </View>

        {/* Info Section */}
        <View style={styles.infoContainer}>
          <Text style={styles.infoTitle}>Қолданылған компоненттер:</Text>
          <Text style={styles.infoText}>✓ SafeAreaView - қауіпсіз аймақ</Text>
          <Text style={styles.infoText}>✓ ScrollView - айналдыру</Text>
          <Text style={styles.infoText}>✓ View - контейнер</Text>
          <Text style={styles.infoText}>✓ Text - мәтін</Text>
          <Text style={styles.infoText}>✓ TextInput - енгізу өрісі</Text>
          <Text style={styles.infoText}>✓ Image - сурет</Text>
          <Text style={styles.infoText}>✓ Button - батырма</Text>
          <Text style={styles.infoText}>✓ Alert - хабарлама</Text>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Зертханалық жұмыс №3
          </Text>
          <Text style={styles.footerText}>
            React Native компоненттері
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  logo: {
    width: 80,
    height: 80,
    marginBottom: 15,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  formContainer: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fafafa',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  button: {
    flex: 1,
    marginHorizontal: 5,
  },
  infoContainer: {
    backgroundColor: '#e3f2fd',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1976d2',
    marginBottom: 10,
  },
  infoText: {
    fontSize: 14,
    color: '#333',
    marginVertical: 3,
  },
  footer: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
  },
  footerText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
});