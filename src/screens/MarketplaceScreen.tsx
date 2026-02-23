import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Image,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import i18n from '../localization/i18n';

interface Listing {
  id: string;
  title: string;
  description: string;
  price: string;
  category: string;
  location: string;
  postedBy: string;
  postedAt: string;
  imageUrl?: string;
}

const MarketplaceScreen: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    {id: 'all', name: 'All', icon: 'apps'},
    {id: 'crops', name: 'Crops', icon: 'grass'},
    {id: 'livestock', name: 'Livestock', icon: 'pets'},
    {id: 'tools', name: 'Tools', icon: 'build'},
    {id: 'seeds', name: 'Seeds', icon: 'spa'},
    {id: 'fertilizer', name: 'Fertilizer', icon: 'eco'},
  ];

  const mockListings: Listing[] = [
    {
      id: '1',
      title: 'Premium Rice Seeds',
      description: 'High-quality rice seeds suitable for Karnataka climate',
      price: '₹2,500/quintal',
      category: 'seeds',
      location: 'Bangalore Rural',
      postedBy: 'Ramesh Kumar',
      postedAt: '2 hours ago',
    },
    {
      id: '2',
      title: 'Milking Cow',
      description: 'Healthy Holstein cow, 5 years old, gives 15L milk daily',
      price: '₹45,000',
      category: 'livestock',
      location: 'Mysore District',
      postedBy: 'Gopal Reddy',
      postedAt: '5 hours ago',
    },
    {
      id: '3',
      title: 'Tractor on Rent',
      description: 'John Deere tractor available for farm work',
      price: '₹1,500/day',
      category: 'tools',
      location: 'Hassan',
      postedBy: 'Shankar Patil',
      postedAt: '1 day ago',
    },
    {
      id: '4',
      title: 'Organic Tomatoes',
      description: 'Fresh organic tomatoes, 100kg available',
      price: '₹20/kg',
      category: 'crops',
      location: 'Kolar',
      postedBy: 'Lakshmi Devi',
      postedAt: '3 days ago',
    },
  ];

  const filteredListings = mockListings.filter(listing => {
    const matchesSearch = listing.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         listing.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || listing.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const renderListing = ({item}: {item: Listing}) => (
    <TouchableOpacity style={styles.listingCard}>
      <View style={styles.listingImageContainer}>
        <Icon name="image" size={40} color="#ccc" />
      </View>
      <View style={styles.listingContent}>
        <Text style={styles.listingTitle}>{item.title}</Text>
        <Text style={styles.listingDescription} numberOfLines={2}>
          {item.description}
        </Text>
        <View style={styles.listingMeta}>
          <Icon name="location-on" size={14} color="#666" />
          <Text style={styles.listingLocation}>{item.location}</Text>
          <Text style={styles.listingPrice}>{item.price}</Text>
        </View>
        <View style={styles.listingFooter}>
          <Text style={styles.postedBy}>Posted by {item.postedBy}</Text>
          <Text style={styles.postedAt}>{item.postedAt}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderCategory = ({item}: {item: any}) => (
    <TouchableOpacity
      style={[
        styles.categoryCard,
        selectedCategory === item.id && styles.selectedCategory,
      ]}
      onPress={() => setSelectedCategory(item.id)}>
      <Icon
        name={item.icon}
        size={24}
        color={selectedCategory === item.id ? 'white' : '#2E7D32'}
      />
      <Text
        style={[
          styles.categoryText,
          selectedCategory === item.id && styles.selectedCategoryText,
        ]}>
        {item.name}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{i18n.t('marketplace')}</Text>
        <TouchableOpacity style={styles.addButton}>
          <Icon name="add" size={24} color="white" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.searchSection}>
          <View style={styles.searchBar}>
            <Icon name="search" size={20} color="#666" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search for crops, tools, livestock..."
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
        </View>

        <View style={styles.categoriesSection}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <FlatList
            data={categories}
            renderItem={renderCategory}
            keyExtractor={item => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesContainer}
          />
        </View>

        <View style={styles.listingsSection}>
          <View style={styles.listingsHeader}>
            <Text style={styles.sectionTitle}>Available Listings</Text>
            <Text style={styles.resultsCount}>{filteredListings.length} results</Text>
          </View>
          <FlatList
            data={filteredListings}
            renderItem={renderListing}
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
  addButton: {
    backgroundColor: '#2E7D32',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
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
  categoriesSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  categoriesContainer: {
    paddingRight: 10,
  },
  categoryCard: {
    alignItems: 'center',
    backgroundColor: 'white',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#2E7D32',
    minWidth: 80,
  },
  selectedCategory: {
    backgroundColor: '#2E7D32',
  },
  categoryText: {
    fontSize: 12,
    color: '#2E7D32',
    fontWeight: '600',
    marginTop: 5,
  },
  selectedCategoryText: {
    color: 'white',
  },
  listingsSection: {
    flex: 1,
  },
  listingsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  resultsCount: {
    fontSize: 14,
    color: '#666',
  },
  listingCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  listingImageContainer: {
    width: 80,
    height: 80,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  listingContent: {
    flex: 1,
  },
  listingTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  listingDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
    lineHeight: 20,
  },
  listingMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  listingLocation: {
    fontSize: 12,
    color: '#666',
    marginLeft: 5,
    flex: 1,
  },
  listingPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  listingFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  postedBy: {
    fontSize: 12,
    color: '#666',
  },
  postedAt: {
    fontSize: 12,
    color: '#999',
  },
});

export default MarketplaceScreen;
