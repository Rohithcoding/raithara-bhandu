import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import i18n from '../localization/i18n';

type RootStackParamList = {
  Login: undefined;
};

type LanguageSelectionScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Login'>;

const LanguageSelectionScreen: React.FC = () => {
  const navigation = useNavigation<LanguageSelectionScreenNavigationProp>();

  const selectLanguage = (language: 'en' | 'kn') => {
    i18n.locale = language;
    navigation.navigate('Login');
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>S Raithara Bandu</Text>
        <Text style={styles.subtitle}>ಎಸ್ ರೈತರ ಬಂಧು</Text>
        <Text style={styles.description}>
          Choose your language / ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆರಿಸಿ
        </Text>
        
        <TouchableOpacity
          style={styles.languageButton}
          onPress={() => selectLanguage('en')}>
          <Text style={styles.languageText}>English</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.languageButton}
          onPress={() => selectLanguage('kn')}>
          <Text style={styles.languageText}>ಕನ್ನಡ (Kannada)</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    paddingHorizontal: 30,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#2E7D32',
    marginBottom: 30,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: '#666',
    marginBottom: 40,
    textAlign: 'center',
  },
  languageButton: {
    backgroundColor: '#2E7D32',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 25,
    marginVertical: 10,
    minWidth: 200,
    alignItems: 'center',
  },
  languageText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default LanguageSelectionScreen;
