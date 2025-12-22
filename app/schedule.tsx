import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Platform, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ScheduleScreen() {
  const params = useLocalSearchParams();
  const router = useRouter();
  
  const { start, end, weekCount, workingDays, hoursCount, prefix } = useMemo(() => ({
    start: parseInt(params.lessonStart as string) || 0,
    end: parseInt(params.lessonEnd as string) || 0,
    weekCount: parseInt(params.weekCount as string) || 0,
    workingDays: parseInt(params.workingDays as string) || 0,
    hoursCount: parseInt(params.hours as string) || 0,
    prefix: (params.prefix as string) || ""
  }), [params]);

  const totalDays = weekCount * workingDays;
  const totalLessonsQty = end >= start ? (end - start + 1) : 0;
  
  const [activeTab, setActiveTab] = useState(0);

  const lessonsPerDay = totalLessonsQty > totalDays ? Math.ceil(totalLessonsQty / totalDays) : 1;

  const getLessonsForDay = (dayIdx: number) => {
    const dayLessons: string[] = [];
    const startIndex = dayIdx * lessonsPerDay;

    for (let i = 0; i < lessonsPerDay; i++) {
      const lessonLabelNum = 1 + startIndex + i; 
      if (lessonLabelNum <= totalLessonsQty) {
        dayLessons.push(`${prefix} Lesson ${lessonLabelNum}`);
      }
    }
    return dayLessons;
  };

  const currentDayLessons = getLessonsForDay(activeTab);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container} key={`root-${totalDays}`}>
        <Stack.Screen options={{ headerShown: false }} />

        <View style={styles.headerNav}>
          <TouchableOpacity onPress={() => router.replace('/')} style={styles.backBtn}>
            <Text style={styles.backBtnText} allowFontScaling={false}>← New Schedule</Text>
          </TouchableOpacity>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabBar}>
            {Array.from({ length: totalDays }).map((_, i) => (
              <TouchableOpacity 
                key={`tab-${i}`} 
                onPress={() => setActiveTab(i)} 
                style={[styles.tab, activeTab === i && styles.activeTab]}
              >
                <Text style={[styles.tabText, activeTab === i && styles.activeTabText]} allowFontScaling={false}>
                  Day {i + 1}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Text style={styles.sectionTitle} allowFontScaling={false}>
            Lessons ({totalLessonsQty} Total)
          </Text>
          <View style={styles.lessonCard}>
            {currentDayLessons.length > 0 ? (
              currentDayLessons.map((lesson, idx) => (
                <Text key={idx} style={styles.lessonText} allowFontScaling={false}>{lesson}</Text>
              ))
            ) : (
              <Text style={styles.emptyText} allowFontScaling={false}>No lessons for this day</Text>
            )}
          </View>

          <Text style={styles.sectionTitle} allowFontScaling={false}>Daily Hours ({hoursCount})</Text>
          {Array.from({ length: hoursCount }).map((_, i) => (
            <View key={`hour-${i}`} style={styles.hourSlot}>
              <Text style={styles.hourLabel} allowFontScaling={false}>Hour {i + 1}</Text>
              <View style={styles.nonEditableBox}>
                <Text style={styles.hourValue} allowFontScaling={false}>Scheduled Slot</Text>
              </View>
            </View>
          ))}
          <View style={{ height: 40 }} />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

 const styles = StyleSheet.create({
  safeArea: { 
    flex: 1, 
    backgroundColor: '#FFF' 
  },
  container: { 
    flex: 1, 
    backgroundColor: '#F8F9FA' 
  },
  headerNav: { 
    backgroundColor: '#FFF', 
    borderBottomWidth: 1, 
    borderBottomColor: '#EEE',
    paddingTop: Platform.OS === 'ios' ? 0 : 10, 
  },
  backBtn: { 
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginBottom: 5,
  },
  backBtnText: { 
    color: '#007AFF', 
    fontWeight: '600',
    fontSize: 16 
  },
  tabBar: { 
    maxHeight: 60 
  },
  tab: { 
    paddingHorizontal: 20, 
    height: 50, 
    justifyContent: 'center', 
    borderBottomWidth: 3, 
    borderBottomColor: 'transparent' 
  },
  activeTab: { 
    borderBottomColor: '#007AFF' 
  },
  tabText: { 
    color: '#8E8E93', 
    fontSize: 14, 
    fontWeight: '500' 
  },
  activeTabText: { 
    color: '#007AFF', 
    fontWeight: '700' 
  },
  scrollContent: { 
    padding: 20,
    paddingTop: 25, 
  },
  sectionTitle: { 
    fontSize: 13, 
    fontWeight: '700', 
    color: '#8E8E93', 
    marginBottom: 12, 
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  lessonCard: { 
    backgroundColor: '#FFF', 
    padding: 24, 
    borderRadius: 16, 
    marginBottom: 25, 
    borderWidth: 1, 
    borderColor: '#E9ECEF',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  lessonText: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    color: '#1C1C1E', 
    marginBottom: 8 
  },
  emptyText: { 
    color: '#C7C7CC', 
    fontStyle: 'italic',
    textAlign: 'center' 
  },
  hourSlot: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginBottom: 12 
  },
  hourLabel: { 
    width: 65, 
    fontSize: 14, 
    color: '#8E8E93',
    fontWeight: '500'
  },
  nonEditableBox: { 
    flex: 1, 
    backgroundColor: '#F2F2F7', 
    padding: 15, 
    borderRadius: 12, 
    borderWidth: 1, 
    borderColor: '#E5E5EA' 
  },
  hourValue: { 
    color: '#3A3A3C',
    fontSize: 15,
    fontWeight: '500'
  }
});