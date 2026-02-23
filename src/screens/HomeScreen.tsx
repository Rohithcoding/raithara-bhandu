import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {useAuth} from '../contexts/AuthContext';
import i18n from '../localization/i18n';

type RootStackParamList = {
  Profile: undefined;
};

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Profile'>;

const HomeScreen: React.FC = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const {user, logout} = useAuth();

  const handleLogout = async () => {
    await logout();
  };

  const quickActions = [
    {
      id: 1,
      title: i18n.t('postListing'),
      subtitle: 'Sell crops, tools, livestock',
      icon: 'add-circle-outline',
      color: '#4CAF50',
    },
    {
      id: 2,
      title: i18n.t('nearbyServices'),
      subtitle: 'Find vets, mechanics, experts',
      icon: 'location-searching',
      color: '#2196F3',
    },
    {
      id: 3,
      title: i18n.t('expenseTracker'),
      subtitle: 'Track farm expenses',
      icon: 'account-balance-wallet',
      color: '#FF9800',
    },
    {
      id: 4,
      title: i18n.t('calculator'),
      subtitle: 'Calculate costs & profits',
      icon: 'calculate',
      color: '#9C27B0',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.welcomeText}>
            Welcome, {user?.displayName || 'Farmer'}! 👋
          </Text>
          <Text style={styles.subtitle}>{i18n.t('welcome')}</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
          <Icon name="account-circle" size={40} color="#2E7D32" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            {quickActions.map(action => (
              <TouchableOpacity key={action.id} style={styles.quickActionCard}>
                <View style={[styles.iconContainer, {backgroundColor: action.color}]}>
                  <Icon name={action.icon} size={30} color="white" />
                </View>
                <Text style={styles.quickActionTitle}>{action.title}</Text>
                <Text style={styles.quickActionSubtitle}>{action.subtitle}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Market Updates</Text>
          <View style={styles.marketCard}>
            <Text style={styles.marketTitle}>Today's Market Prices</Text>
            <View style={styles.priceRow}>
              <Text style={styles.cropName}>Rice (ಭತ್ತ)</Text>
              <Text style={styles.price}>₹2,500/quintal</Text>
            </View>
            <View style={styles.priceRow}>
              <Text style={styles.cropName}>Wheat (ಗೋಧಿ)</Text>
              <Text style={styles.price}>₹2,200/quintal</Text>
            </View>
            <View style={styles.priceRow}>
              <Text style={styles.cropName}>Tomato (ಟೊಮೇಟೊ)</Text>
              <Text style={styles.price}>₹1,800/quintal</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Weather Info</Text>
          <View style={styles.weatherCard}>
            <Text style={styles.weatherTitle}>Today's Weather</Text>
            <View style={styles.weatherInfo}>
              <Icon name="wb-sunny" size={40} color="#FFA500" />
              <View style={styles.weatherDetails}>
                <Text style={styles.temperature}>28°C</Text>
                <Text style={styles.weatherDesc}>Partly Cloudy</Text>
                <Text style={styles.humidity}>Humidity: 65%</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  welcomeText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickActionCard: {
    width: '48%',
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  quickActionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
    marginBottom: 5,
  },
  quickActionSubtitle: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  marketCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  marketTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  cropName: {
    fontSize: 14,
    color: '#333',
  },
  price: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2E7D32',
  },
  weatherCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  weatherTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  weatherInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  weatherDetails: {
    marginLeft: 15,
  },
  temperature: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  weatherDesc: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  humidity: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
});

export default HomeScreen;
