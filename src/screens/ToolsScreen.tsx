import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import ExpenseTracker from '../components/ExpenseTracker';
import Calculator from '../components/Calculator';

const ToolsScreen: React.FC = () => {

  const tools = [
    {
      id: 1,
      title: i18n.t('expenseTracker'),
      description: 'Track daily farm expenses and income',
      icon: 'account-balance-wallet',
      color: '#FF9800',
      route: 'ExpenseTracker' as const,
    },
    {
      id: 2,
      title: i18n.t('calculator'),
      description: 'Calculate crop costs and profits',
      icon: 'calculate',
      color: '#9C27B0',
      route: 'Calculator' as const,
    },
    {
      id: 3,
      title: 'Crop Calendar',
      description: 'Plan your farming schedule',
      icon: 'calendar-today',
      color: '#2196F3',
      route: null,
    },
    {
      id: 4,
      title: 'Weather Forecast',
      description: 'Get weather updates for your area',
      icon: 'wb-cloudy',
      color: '#00BCD4',
      route: null,
    },
    {
      id: 5,
      title: 'Soil Testing',
      description: 'Record and analyze soil data',
      icon: 'terrain',
      color: '#795548',
      route: null,
    },
    {
      id: 6,
      title: 'Pest Control Guide',
      description: 'Identify and treat crop diseases',
      icon: 'bug-report',
      color: '#F44336',
      route: null,
    },
    {
      id: 7,
      title: 'Market Prices',
      description: 'Current crop market prices',
      icon: 'trending-up',
      color: '#4CAF50',
      route: null,
    },
    {
      id: 8,
      title: 'Loan Calculator',
      description: 'Calculate agricultural loans',
      icon: 'account-balance',
      color: '#607D8B',
      route: null,
    },
  ];

  const handleToolPress = (tool: typeof tools[0]) => {
    if (tool.route === 'ExpenseTracker') {
      Alert.alert('Expense Tracker', 'Opening expense tracker...');
    } else if (tool.route === 'Calculator') {
      Alert.alert('Calculator', 'Opening calculator...');
    } else {
      Alert.alert('Coming Soon', `${tool.title} feature will be available soon!`);
    }
  };

  const renderTool = (tool: typeof tools[0]) => (
    <TouchableOpacity
      key={tool.id}
      style={styles.toolCard}
      onPress={() => handleToolPress(tool)}>
      <View style={[styles.iconContainer, {backgroundColor: tool.color}]}>
        <Icon name={tool.icon} size={32} color="white" />
      </View>
      <Text style={styles.toolTitle}>{tool.title}</Text>
      <Text style={styles.toolDescription}>{tool.description}</Text>
      <View style={styles.toolFooter}>
        <Text style={styles.toolStatus}>
          {tool.route ? 'Available' : 'Coming Soon'}
        </Text>
        <Icon name="arrow-forward" size={16} color="#666" />
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{i18n.t('tools')}</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Farm Management Tools</Text>
          <View style={styles.toolsGrid}>
            {tools.slice(0, 4).map(renderTool)}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Financial Tools</Text>
          <View style={styles.toolsGrid}>
            {tools.slice(4, 6).map(renderTool)}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Information Tools</Text>
          <View style={styles.toolsGrid}>
            {tools.slice(6).map(renderTool)}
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
  content: {
    flex: 1,
    padding: 20,
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  toolsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  toolCard: {
    width: '48%',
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
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  toolTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 6,
  },
  toolDescription: {
    fontSize: 12,
    color: '#666',
    lineHeight: 16,
    marginBottom: 12,
    flex: 1,
  },
  toolFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  toolStatus: {
    fontSize: 11,
    color: '#666',
    fontStyle: 'italic',
  },
});

export default ToolsScreen;
