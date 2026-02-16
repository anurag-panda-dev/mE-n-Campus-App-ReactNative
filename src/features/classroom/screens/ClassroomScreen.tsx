import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '../../../components/common';
import { Header } from '../../../components/layout/Header';
import { colors, typography, spacing, borderRadius, shadows } from '../../../theme';

/**
 * Classroom Screen
 * Shows classroom information, assignments, and resources
 * Based on Figma design
 */

interface ClassroomScreenProps {
  navigation: any;
}

export const ClassroomScreen: React.FC<ClassroomScreenProps> = ({ navigation }) => {
  const [selectedTab, setSelectedTab] = useState<'assignments' | 'resources' | 'people'>('assignments');

  /**
   * Navigate back to dashboard
   */
  const handleGoBack = () => {
    navigation.goBack();
  };

  /**
   * Render tab content
   */
  const renderTabContent = () => {
    switch (selectedTab) {
      case 'assignments':
        return (
          <View>
            <Card style={styles.card}>
              <View style={styles.assignmentItem}>
                <View style={styles.assignmentHeader}>
                  <Text style={styles.assignmentTitle}>Mathematics Assignment 1</Text>
                  <View style={[styles.badge, styles.badgePending]}>
                    <Text style={styles.badgeText}>Pending</Text>
                  </View>
                </View>
                <Text style={styles.assignmentDescription}>
                  Complete exercises 1-10 from Chapter 3
                </Text>
                <View style={styles.assignmentFooter}>
                  <View style={styles.assignmentMeta}>
                    <Ionicons name="calendar-outline" size={16} color={colors.text.secondary} />
                    <Text style={styles.assignmentMetaText}>Due: Feb 25, 2026</Text>
                  </View>
                </View>
              </View>
            </Card>

            <Card style={styles.card}>
              <View style={styles.assignmentItem}>
                <View style={styles.assignmentHeader}>
                  <Text style={styles.assignmentTitle}>Physics Lab Report</Text>
                  <View style={[styles.badge, styles.badgeSubmitted]}>
                    <Text style={styles.badgeText}>Submitted</Text>
                  </View>
                </View>
                <Text style={styles.assignmentDescription}>
                  Write a detailed report on the projectile motion experiment
                </Text>
                <View style={styles.assignmentFooter}>
                  <View style={styles.assignmentMeta}>
                    <Ionicons name="calendar-outline" size={16} color={colors.text.secondary} />
                    <Text style={styles.assignmentMetaText}>Due: Feb 20, 2026</Text>
                  </View>
                </View>
              </View>
            </Card>
          </View>
        );

      case 'resources':
        return (
          <View>
            <Card style={styles.card}>
              <TouchableOpacity style={styles.resourceItem}>
                <View style={styles.resourceIcon}>
                  <Ionicons name="document-text" size={24} color={colors.primary} />
                </View>
                <View style={styles.resourceContent}>
                  <Text style={styles.resourceTitle}>Course Syllabus</Text>
                  <Text style={styles.resourceMeta}>PDF • 2.5 MB</Text>
                </View>
                <Ionicons name="download-outline" size={20} color={colors.text.secondary} />
              </TouchableOpacity>
            </Card>

            <Card style={styles.card}>
              <TouchableOpacity style={styles.resourceItem}>
                <View style={styles.resourceIcon}>
                  <Ionicons name="document-text" size={24} color={colors.primary} />
                </View>
                <View style={styles.resourceContent}>
                  <Text style={styles.resourceTitle}>Lecture Notes - Week 1</Text>
                  <Text style={styles.resourceMeta}>PDF • 1.8 MB</Text>
                </View>
                <Ionicons name="download-outline" size={20} color={colors.text.secondary} />
              </TouchableOpacity>
            </Card>
          </View>
        );

      case 'people':
        return (
          <View>
            <Text style={styles.subsectionTitle}>Teachers</Text>
            <Card style={styles.card}>
              <View style={styles.personItem}>
                <View style={styles.personAvatar}>
                  <Ionicons name="person" size={24} color={colors.primary} />
                </View>
                <View style={styles.personContent}>
                  <Text style={styles.personName}>Dr. John Smith</Text>
                  <Text style={styles.personRole}>Professor</Text>
                </View>
              </View>
            </Card>

            <Text style={styles.subsectionTitle}>Students</Text>
            <Card style={styles.card}>
              <View style={styles.personItem}>
                <View style={styles.personAvatar}>
                  <Ionicons name="person" size={24} color={colors.secondary} />
                </View>
                <View style={styles.personContent}>
                  <Text style={styles.personName}>Jane Doe</Text>
                  <Text style={styles.personRole}>Student</Text>
                </View>
              </View>
            </Card>
          </View>
        );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Classroom" showBack onBackPress={handleGoBack} />
      
      {/* Class Info Banner */}
      <View style={styles.classBanner}>
        <Text style={styles.className}>Computer Science 101</Text>
        <Text style={styles.classCode}>Class Code: CS101-2026</Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, selectedTab === 'assignments' && styles.tabActive]}
          onPress={() => setSelectedTab('assignments')}
        >
          <Text style={[styles.tabText, selectedTab === 'assignments' && styles.tabTextActive]}>
            Assignments
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, selectedTab === 'resources' && styles.tabActive]}
          onPress={() => setSelectedTab('resources')}
        >
          <Text style={[styles.tabText, selectedTab === 'resources' && styles.tabTextActive]}>
            Resources
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, selectedTab === 'people' && styles.tabActive]}
          onPress={() => setSelectedTab('people')}
        >
          <Text style={[styles.tabText, selectedTab === 'people' && styles.tabTextActive]}>
            People
          </Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {renderTabContent()}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  classBanner: {
    backgroundColor: colors.primary,
    padding: spacing.lg,
  },
  className: {
    fontSize: typography.fontSize.xxl,
    fontWeight: typography.fontWeight.bold,
    color: colors.text.inverse,
    marginBottom: spacing.xs,
  },
  classCode: {
    fontSize: typography.fontSize.sm,
    color: colors.text.inverse,
    opacity: 0.9,
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  tab: {
    flex: 1,
    paddingVertical: spacing.md,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabActive: {
    borderBottomColor: colors.primary,
  },
  tabText: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.medium,
    color: colors.text.secondary,
  },
  tabTextActive: {
    color: colors.primary,
    fontWeight: typography.fontWeight.bold,
  },
  scrollContent: {
    padding: spacing.lg,
  },
  card: {
    marginBottom: spacing.md,
  },
  subsectionTitle: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  
  // Assignment styles
  assignmentItem: {},
  assignmentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  assignmentTitle: {
    flex: 1,
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
    marginRight: spacing.sm,
  },
  assignmentDescription: {
    fontSize: typography.fontSize.sm,
    color: colors.text.secondary,
    marginBottom: spacing.md,
  },
  assignmentFooter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  assignmentMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  assignmentMetaText: {
    fontSize: typography.fontSize.xs,
    color: colors.text.secondary,
    marginLeft: spacing.xs,
  },
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  badgePending: {
    backgroundColor: colors.warning + '20',
  },
  badgeSubmitted: {
    backgroundColor: colors.success + '20',
  },
  badgeText: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semibold,
  },

  // Resource styles
  resourceItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  resourceIcon: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.md,
    backgroundColor: colors.primary + '10',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  resourceContent: {
    flex: 1,
  },
  resourceTitle: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.medium,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  resourceMeta: {
    fontSize: typography.fontSize.xs,
    color: colors.text.secondary,
  },

  // Person styles
  personItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  personAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  personContent: {
    flex: 1,
  },
  personName: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.medium,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  personRole: {
    fontSize: typography.fontSize.sm,
    color: colors.text.secondary,
  },
});
