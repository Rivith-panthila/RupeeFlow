
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors, Spacing } from '@/constants/theme';

export default function HomeScreen() {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  const colors = Colors[isDark ? 'dark' : 'light'];

  const styles = createStyles(colors);

  const transactions = [
    {
      title: 'Monthly Salary',
      category: 'Income',
      date: 'Today, 9:00 AM',
      amount: '+ Rs. 100,000',
      type: 'income',
      icon: '💼',
    },
    {
      title: 'Food & Dining',
      category: 'Food',
      date: 'Yesterday',
      amount: '- Rs. 2,500',
      type: 'expense',
      icon: '🍔',
    },
    {
      title: 'Transport',
      category: 'Travel',
      date: 'Yesterday',
      amount: '- Rs. 1,500',
      type: 'expense',
      icon: '🚌',
    },
    {
      title: 'Freelance Work',
      category: 'Income',
      date: 'Dec 2, 2026',
      amount: '+ Rs. 15,000',
      type: 'income',
      icon: '💻',
    },
  ];

  return (
    <SafeAreaView
      style={styles.safeArea}
      edges={['top']}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.appName}>RupeeFlow 💙</Text>
            <Text style={styles.greeting}>Welcome back!</Text>
          </View>

          <TouchableOpacity
            style={styles.profileButton}
            onPress={() => Alert.alert('RupeeFlow', 'Profile coming soon!')}
          >
            <Text style={styles.profileIcon}>👤</Text>
          </TouchableOpacity>
        </View>

        {/* Balance Card */}
        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>TOTAL BALANCE</Text>

          <Text style={styles.balanceAmount}>
            Rs. 85,000.00
          </Text>

          <View style={styles.balanceFooter}>
            <Text style={styles.balanceFooterText}>
              Your available balance
            </Text>
            <Text style={styles.balanceEmoji}>💰</Text>
          </View>
        </View>

        {/* Income and Expenses */}
        <View style={styles.summaryContainer}>
          <View style={styles.summaryCard}>
            <View style={styles.summaryTop}>
              <Text style={styles.summaryIcon}>↗</Text>
              <Text style={styles.summaryLabel}>Income</Text>
            </View>

            <Text style={[styles.summaryAmount, { color: colors.success }]}>
              Rs. 115,000
            </Text>

            <Text style={styles.summaryCaption}>Total received</Text>
          </View>

          <View style={styles.summaryCard}>
            <View style={styles.summaryTop}>
              <Text style={[styles.summaryIcon, { color: colors.danger }]}>
                ↘
              </Text>
              <Text style={styles.summaryLabel}>Expenses</Text>
            </View>

            <Text style={[styles.summaryAmount, { color: colors.danger }]}>
              Rs. 30,000
            </Text>

            <Text style={styles.summaryCaption}>Total spent</Text>
          </View>
        </View>

        {/* Add Transaction */}
        <TouchableOpacity
          style={styles.addButton}
          activeOpacity={0.8}
          onPress={() =>
            Alert.alert(
              'Add Transaction',
              'We will build the transaction form next!'
            )
          }
        >
          <Text style={styles.addButtonText}>
            + Add New Transaction
          </Text>
        </TouchableOpacity>

        {/* Monthly Overview */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              Monthly Overview
            </Text>
            <Text style={styles.sectionSubtitle}>
              December 2026
            </Text>
          </View>

          <View style={styles.overviewCard}>
            <View style={styles.overviewRow}>
              <Text style={styles.overviewLabel}>Income</Text>
              <Text style={[styles.overviewValue, { color: colors.success }]}>
                Rs. 115,000
              </Text>
            </View>

            <View style={styles.progressBackground}>
              <View
                style={[
                  styles.progressFill,
                  {
                    width: '100%',
                    backgroundColor: colors.success,
                  },
                ]}
              />
            </View>

            <View style={styles.overviewRow}>
              <Text style={styles.overviewLabel}>Expenses</Text>
              <Text style={[styles.overviewValue, { color: colors.danger }]}>
                Rs. 30,000
              </Text>
            </View>

            <View style={styles.progressBackground}>
              <View
                style={[
                  styles.progressFill,
                  {
                    width: '26%',
                    backgroundColor: colors.danger,
                  },
                ]}
              />
            </View>
          </View>
        </View>

        {/* Recent Transactions */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              Recent Transactions
            </Text>

            <TouchableOpacity
              onPress={() =>
                Alert.alert('Transactions', 'Transaction history coming soon!')
              }
            >
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.transactionsCard}>
            {transactions.map((item, index) => (
              <View key={index}>
                <View style={styles.transactionRow}>
                  <View style={styles.transactionIcon}>
                    <Text style={styles.transactionEmoji}>
                      {item.icon}
                    </Text>
                  </View>

                  <View style={styles.transactionInfo}>
                    <Text style={styles.transactionTitle}>
                      {item.title}
                    </Text>
                    <Text style={styles.transactionDate}>
                      {item.date} · {item.category}
                    </Text>
                  </View>

                  <Text
                    style={[
                      styles.transactionAmount,
                      {
                        color:
                          item.type === 'income'
                            ? colors.success
                            : colors.danger,
                      },
                    ]}
                  >
                    {item.amount}
                  </Text>
                </View>

                {index !== transactions.length - 1 && (
                  <View style={styles.divider} />
                )}
              </View>
            ))}
          </View>
        </View>

        <Text style={styles.footer}>
          RupeeFlow • Manage your money wisely 💙
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = (colors: (typeof Colors)['light'] | (typeof Colors)['dark']) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors.background,
    },

    scrollContent: {
      paddingHorizontal: Spacing.three,
      paddingBottom: 32,
    },

    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 18,
    },

    appName: {
      fontSize: 25,
      fontWeight: '800',
      color: colors.primary,
    },

    greeting: {
      fontSize: 14,
      color: colors.textSecondary,
      marginTop: 4,
    },

    profileButton: {
      width: 44,
      height: 44,
      borderRadius: 22,
      backgroundColor: colors.backgroundSelected,
      justifyContent: 'center',
      alignItems: 'center',
    },

    profileIcon: {
      fontSize: 22,
    },

    balanceCard: {
      backgroundColor: colors.primary,
      borderRadius: 20,
      padding: 22,
      marginTop: 10,
      marginBottom: 18,
    },

    balanceLabel: {
      color: '#EAF3FF',
      fontSize: 12,
      fontWeight: '700',
      letterSpacing: 1.5,
    },

    balanceAmount: {
      color: '#FFFFFF',
      fontSize: 30,
      fontWeight: '800',
      marginTop: 12,
    },

    balanceFooter: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 15,
    },

    balanceFooterText: {
      color: '#EAF3FF',
      fontSize: 13,
    },

    balanceEmoji: {
      fontSize: 25,
    },

    summaryContainer: {
      flexDirection: 'row',
      gap: 12,
    },

    summaryCard: {
      flex: 1,
      backgroundColor: colors.backgroundElement,
      padding: 15,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: colors.border,
    },

    summaryTop: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 7,
    },

    summaryIcon: {
      fontSize: 20,
      color: colors.success,
      fontWeight: '800',
    },

    summaryLabel: {
      fontSize: 14,
      color: colors.textSecondary,
      fontWeight: '600',
    },

    summaryAmount: {
      fontSize: 17,
      fontWeight: '800',
      marginTop: 12,
    },

    summaryCaption: {
      fontSize: 11,
      color: colors.textSecondary,
      marginTop: 5,
    },

    addButton: {
      backgroundColor: colors.primary,
      paddingVertical: 16,
      borderRadius: 14,
      alignItems: 'center',
      marginTop: 20,
    },

    addButtonText: {
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: '700',
    },

    section: {
      marginTop: 27,
    },

    sectionHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 13,
    },

    sectionTitle: {
      color: colors.text,
      fontSize: 19,
      fontWeight: '800',
    },

    sectionSubtitle: {
      color: colors.textSecondary,
      fontSize: 12,
    },

    overviewCard: {
      backgroundColor: colors.backgroundElement,
      borderRadius: 16,
      padding: 17,
      borderWidth: 1,
      borderColor: colors.border,
    },

    overviewRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 10,
    },

    overviewLabel: {
      fontSize: 13,
      color: colors.textSecondary,
      fontWeight: '600',
    },

    overviewValue: {
      fontSize: 13,
      fontWeight: '800',
    },

    progressBackground: {
      height: 8,
      backgroundColor: colors.backgroundSelected,
      borderRadius: 10,
      overflow: 'hidden',
      marginBottom: 19,
    },

    progressFill: {
      height: '100%',
      borderRadius: 10,
    },

    seeAll: {
      color: colors.primary,
      fontSize: 13,
      fontWeight: '700',
    },

    transactionsCard: {
      backgroundColor: colors.backgroundElement,
      borderRadius: 16,
      paddingHorizontal: 14,
      borderWidth: 1,
      borderColor: colors.border,
    },

    transactionRow: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 15,
      gap: 10,
    },

    transactionIcon: {
      width: 42,
      height: 42,
      borderRadius: 13,
      backgroundColor: colors.backgroundSelected,
      justifyContent: 'center',
      alignItems: 'center',
    },

    transactionEmoji: {
      fontSize: 20,
    },

    transactionInfo: {
      flex: 1,
    },

    transactionTitle: {
      fontSize: 14,
      fontWeight: '700',
      color: colors.text,
    },

    transactionDate: {
      fontSize: 11,
      color: colors.textSecondary,
      marginTop: 5,
    },

    transactionAmount: {
      fontSize: 12,
      fontWeight: '800',
    },

    divider: {
      height: 1,
      backgroundColor: colors.border,
    },

    footer: {
      textAlign: 'center',
      color: colors.textSecondary,
      fontSize: 11,
      marginTop: 25,
      marginBottom: 10,
    },
  });
