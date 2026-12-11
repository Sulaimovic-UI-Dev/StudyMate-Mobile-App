import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

import Button from "../components/Button";
import Header from "../components/Header";
import { COLORS } from "../constants/colors";
import { useTasks } from "../context/TaskContext";
import { DAY_NAMES, MONTH_NAMES, addDays, dayLabel, parseISODate, toISODate } from "../utils/date";

const DAYS_TO_OFFER = 14;

// Add task screen (opens as a modal). Due date is picked from the next 14 days.
export default function AddTaskScreen() {
  const router = useRouter();
  const { addTask } = useTasks();

  const today = new Date();
  const dates = Array.from({ length: DAYS_TO_OFFER }, (_, i) => addDays(today, i));

  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [selectedISO, setSelectedISO] = useState(toISODate(today));
  const [error, setError] = useState("");

  const close = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/home");
  };

  const save = () => {
    if (title.trim().length === 0) {
      setError("Please enter a task title.");
      return;
    }
    addTask({ title, subject, dueDate: selectedISO });
    close();
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Header
            title="New task"
            right={
              <Pressable onPress={close} hitSlop={10} accessibilityRole="button" accessibilityLabel="Close">
                <Ionicons name="close" size={28} color={COLORS.navy} />
              </Pressable>
            }
          />

          <Text style={styles.label}>Title</Text>
          <TextInput
            value={title}
            onChangeText={(text) => {
              setTitle(text);
              if (error) setError("");
            }}
            placeholder="e.g. Group presentation"
            placeholderTextColor={COLORS.muted}
            style={[styles.input, error ? styles.inputError : null]}
            returnKeyType="next"
          />
          {error ? <Text style={styles.error}>{error}</Text> : null}

          <Text style={styles.label}>Subject (optional)</Text>
          <TextInput
            value={subject}
            onChangeText={setSubject}
            placeholder="e.g. ISM 308"
            placeholderTextColor={COLORS.muted}
            style={styles.input}
            returnKeyType="done"
          />

          <Text style={styles.label}>Due date</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.dates}>
            {dates.map((date) => {
              const iso = toISODate(date);
              const active = iso === selectedISO;
              return (
                <Pressable
                  key={iso}
                  onPress={() => setSelectedISO(iso)}
                  style={[styles.dateChip, active && styles.dateChipActive]}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                  accessibilityLabel={dayLabel(date)}
                >
                  <Text style={[styles.dateName, active && styles.dateTextActive]}>
                    {DAY_NAMES[date.getDay()]}
                  </Text>
                  <Text style={[styles.dateNumber, active && styles.dateTextActive]}>{date.getDate()}</Text>
                  <Text style={[styles.dateMonth, active && styles.dateTextActive]}>
                    {MONTH_NAMES[date.getMonth()]}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
          <Text style={styles.selected}>Due {dayLabel(parseISODate(selectedISO))}</Text>

          <View style={styles.actions}>
            <Button title="Add task" icon="add" onPress={save} />
            <Button title="Cancel" variant="soft" onPress={close} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  flex: { flex: 1 },
  content: { padding: 20, paddingBottom: 40 },
  label: { marginTop: 18, marginBottom: 8, fontSize: 15, fontWeight: "700", color: COLORS.navy },
  input: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 14,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.trackBlue,
    fontSize: 16,
    color: COLORS.navy,
  },
  inputError: { borderColor: COLORS.danger },
  error: { marginTop: 6, fontSize: 14, color: COLORS.danger },
  dates: { gap: 10, paddingVertical: 2 },
  dateChip: {
    width: 62,
    alignItems: "center",
    paddingVertical: 10,
    borderRadius: 14,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.trackBlue,
  },
  dateChipActive: { backgroundColor: COLORS.blue, borderColor: COLORS.blue },
  dateName: { fontSize: 12, fontWeight: "600", color: COLORS.muted },
  dateNumber: { marginVertical: 2, fontSize: 20, fontWeight: "800", color: COLORS.navy },
  dateMonth: { fontSize: 12, color: COLORS.muted },
  dateTextActive: { color: COLORS.white },
  selected: { marginTop: 10, fontSize: 14, color: COLORS.muted },
  actions: { marginTop: 28, gap: 12 },
});
