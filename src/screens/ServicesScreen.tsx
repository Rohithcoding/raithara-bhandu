import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  ScrollView,
  SafeAreaView,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import i18n from '../localization/i18n';

interface ServiceProvider {
  id: string;
  name: string;
  service: string;
  phone: string;
  location: string;
  distance: string;
  rating: number;
  experience: string;
  available: boolean;
}

const ServicesScreen: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedService, setSelectedService] = useState('all');

  const services = [
    {id: 'all', name: 'All Services', icon: 'apps'},
    {id: 'veterinary', name: 'Veterinary', icon: 'pets'},
    {id: 'mechanic', name: 'Tractor Mechanic', icon: 'build'},
    {id: 'agriculture', name: 'Agriculture Expert', icon: 'eco'},
    {id: 'pesticide', name: 'Pesticide Expert', icon: 'bug-report'},
    {id: 'irrigation', name: 'Irrigation', icon: 'water-drop'},
  ];

  const mockProviders: ServiceProvider[] = [
    {
      id: '1',
      name: 'Dr. Ramesh Kumar',
      service: 'veterinary',
      phone: '+91 98765 43210',
      location: 'Bangalore Rural',
      distance: '2.5 km',
      rating: 4.8,
      experience: '10 years',
      available: true,
    },
    {
      id: '2',
      name: 'Shankar Mechanic',
      service: 'mechanic',
      phone: '+91 98765 43211',
      location: 'Hassan',
      distance: '5.0 km',
      rating: 4.5,
      experience: '8 years',
      available: true,
    },
    {
      id: '3',
      name: 'Prof. Suresh',
      service: 'agriculture',
      phone: '+91 98765 43212',
      location: 'Mysore',
      distance: '12.0 km',
      rating: 4.9,
      experience: '15 years',
      available: false,
    },
    {
      id: '4',
      name: 'Ganesh Pesticide Expert',
      service: 'pesticide',
      phone: '+91 98765 43213',
      location: 'Mandya',
      distance: '8.3 km',
      rating: 4.6,
      experience: '6 years',
      available: true,
    },
  ];

  const filteredProviders = mockProviders.filter(provider => {
    const matchesSearch = provider.name.toLowerCase().indexOf(searchQuery.toLowerCase()) !== -1 ||
                         provider.service.toLowerCase().indexOf(searchQuery.toLowerCase()) !== -1;
    const matchesService = selectedService === 'all' || provider.service === selectedService;
    return matchesSearch && matchesService;
  });

  const handleCall = (phone: string) => {
    Alert.alert('Call Service Provider', `Would you like to call ${phone}?`, [
      {text: 'Cancel', style: 'cancel'},
      {text: 'Call', onPress: () => console.log('Calling:', phone)},
    ]);
  };

  const renderProvider = ({item}: {item: ServiceProvider}) => (
    <View style={styles.providerCard}>
      <View style={styles.providerHeader}>
        <View style={styles.providerInfo}>
          <Text style={styles.providerName}>{item.name}</Text>
          <Text style={styles.providerService}>
            {services.find(s => s.id === item.service)?.name}
          </Text>
          <View style={styles.providerMeta}>
            <View style={styles.ratingContainer}>
              <Icon name="star" size={16} color="#FFA500" />
              <Text style={styles.rating}>{item.rating}</Text>
            </View>
            <Text style={styles.experience}>{item.experience}</Text>
          </View>
        </View>
        <View style={[styles.availabilityBadge, item.available ? styles.available : styles.unavailable]}>
          <Text style={[styles.availabilityText, item.available ? styles.availableText : styles.unavailableText]}>
            {item.available ? 'Available' : 'Busy'}
          </Text>
        </View>
      </View>

      <View style={styles.providerDetails}>
        <View style={styles.detailRow}>
          <Icon name="location-on" size={16} color="#666" />
          <Text style={styles.detailText}>{item.location}</Text>
          <Text style={styles.distance}>{item.distance}</Text>
        </View>
        <View style={styles.detailRow}>
          <Icon name="phone" size={16} color="#666" />
          <Text style={styles.detailText}>{item.phone}</Text>
        </View>
      </View>

      <View style={styles.providerActions}>
        <TouchableOpacity
          style={[styles.actionButton, styles.callButton]}
          onPress={() => handleCall(item.phone)}>
          <Icon name="call" size={20} color="white" />
          <Text style={styles.actionButtonText}>Call</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionButton, styles.messageButton]}>
          <Icon name="message" size={20} color="#2E7D32" />
          <Text style={[styles.actionButtonText, styles.messageButtonText]}>Message</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderService = ({item}: {item: any}) => (
    <TouchableOpacity
      style={[
        styles.serviceCard,
        selectedService === item.id && styles.selectedService,
      ]}
      onPress={() => setSelectedService(item.id)}>
      <Icon
        name={item.icon}
        size={24}
        color={selectedService === item.id ? 'white' : '#2E7D32'}
      />
      <Text
        style={[
          styles.serviceText,
          selectedService === item.id && styles.selectedServiceText,
        ]}>
        {item.name}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{i18n.t('services')}</Text>
        <TouchableOpacity style={styles.mapButton}>
          <Icon name="map" size={24} color="#2E7D32" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.searchSection}>
          <View style={styles.searchBar}>
            <Icon name="search" size={20} color="#666" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search service providers..."
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
        </View>

        <View style={styles.servicesSection}>
          <Text style={styles.sectionTitle}>Service Types</Text>
          <FlatList
            data={services}
            renderItem={renderService}
            keyExtractor={item => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.servicesContainer}
          />
        </View>

        <View style={styles.providersSection}>
          <View style={styles.providersHeader}>
            <Text style={styles.sectionTitle}>Nearby Providers</Text>
            <Text style={styles.resultsCount}>{filteredProviders.length} found</Text>
          </View>
          <FlatList
            data={filteredProviders}
            renderItem={renderProvider}
            keyExtractor={item => item.id}
            scrollEnabled={false}
          />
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
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  mapButton: {
    padding: 8,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  searchSection: {
    marginBottom: 20,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
  },
  servicesSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  servicesContainer: {
    paddingRight: 10,
  },
  serviceCard: {
    alignItems: 'center',
    backgroundColor: 'white',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#2E7D32',
    minWidth: 100,
  },
  selectedService: {
    backgroundColor: '#2E7D32',
  },
  serviceText: {
    fontSize: 12,
    color: '#2E7D32',
    fontWeight: '600',
    marginTop: 5,
    textAlign: 'center',
  },
  selectedServiceText: {
    color: 'white',
  },
  providersSection: {
    flex: 1,
  },
  providersHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  resultsCount: {
    fontSize: 14,
    color: '#666',
  },
  providerCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  providerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  providerInfo: {
    flex: 1,
  },
  providerName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  providerService: {
    fontSize: 14,
    color: '#666',
    marginBottom: 6,
  },
  providerMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 15,
  },
  rating: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginLeft: 4,
  },
  experience: {
    fontSize: 14,
    color: '#666',
  },
  availabilityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  available: {
    backgroundColor: '#4CAF50',
  },
  unavailable: {
    backgroundColor: '#F44336',
  },
  availabilityText: {
    fontSize: 12,
    fontWeight: '600',
  },
  availableText: {
    color: 'white',
  },
  unavailableText: {
    color: 'white',
  },
  providerDetails: {
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  detailText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 8,
    flex: 1,
  },
  distance: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2E7D32',
  },
  providerActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 8,
    flex: 1,
    marginHorizontal: 5,
  },
  callButton: {
    backgroundColor: '#2E7D32',
  },
  messageButton: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#2E7D32',
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: 'white',
    marginLeft: 6,
  },
  messageButtonText: {
    color: '#2E7D32',
  },
});

export default ServicesScreen;
