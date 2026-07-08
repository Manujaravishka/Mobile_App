import { useState } from 'react';
import {
  StyleSheet, Text, TouchableOpacity, View, ScrollView,
  KeyboardAvoidingView, Platform, Alert, TextInput,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import PrimaryButton from '../components/ui/PrimaryButton';
import { Colors, Typography, Spacing } from '../constants/theme';
import type { RegisterScreenProps } from '../types';

export default function RegisterScreen({ navigation }: RegisterScreenProps) {
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string | null>>({});

  const getPasswordStrength = (pw: string): number => {
    if (!pw) return 0;
    if (pw.length < 6) return 1;
    if (pw.length < 8) return 2;
    if (pw.length < 12) return 3;
    return 4;
  };

  const strength = getPasswordStrength(password);
  const strengthLabels = ['', 'Weak', 'Fair', 'Good', 'Strong'];
  const strengthColors = ['', Colors.error, Colors.gold, Colors.gold, Colors.gold];

  const handleRegister = async () => {
    const newErrors: Record<string, string | null> = {};
    if (!name.trim()) newErrors.name = 'Name is required';
    if (!email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      newErrors.email = 'Invalid email format';
    if (!password.trim()) newErrors.password = 'Password is required';
    else if (password.length < 6) newErrors.password = 'At least 6 characters';
    if (!confirmPassword.trim()) newErrors.confirmPassword = 'Confirm your password';
    else if (password !== confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);
    try {
      await register(name.trim(), email.trim(), password);
    } catch (error: unknown) {
      const fbErr = error as { code?: string };
      const msg = getFirebaseErrorMessage(fbErr.code ?? '');
      Alert.alert('Registration Failed', msg);
    } finally {
      setLoading(false);
    }
  };

  const getFirebaseErrorMessage = (code: string): string => {
    switch (code) {
      case 'auth/email-already-in-use': return 'This email is already registered.';
      case 'auth/invalid-email': return 'Invalid email format.';
      case 'auth/weak-password': return 'Password should be at least 6 characters.';
      case 'auth/operation-not-allowed': return 'Email/password accounts are not enabled.';
      default: return 'An error occurred. Please try again.';
    }
  };

  return (
    <View style={styles.bg}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          <View style={styles.logoSection}>
            <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
              <Text style={styles.backIcon}>←</Text>
            </TouchableOpacity>
            <Text style={styles.logoIcon}>📚</Text>
            <Text style={styles.appName}>Join BookNest</Text>
            <Text style={styles.tagline}>Create your premium account</Text>
          </View>

          <View style={styles.formSection}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Name</Text>
              <View style={[styles.inputWrapper, errors.name && styles.inputError]}>
                <Text style={styles.inputIcon}>👤</Text>
                <TextInput
                  style={styles.input}
                  value={name}
                  onChangeText={(t) => { setName(t); if (errors.name) setErrors((e) => ({ ...e, name: null })); }}
                  placeholder="Your name"
                  placeholderTextColor={Colors.textMuted}
                  editable={!loading}
                  selectionColor={Colors.gold}
                />
              </View>
              {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Email</Text>
              <View style={[styles.inputWrapper, errors.email && styles.inputError]}>
                <Text style={styles.inputIcon}>✉</Text>
                <TextInput
                  style={styles.input}
                  value={email}
                  onChangeText={(t) => { setEmail(t); if (errors.email) setErrors((e) => ({ ...e, email: null })); }}
                  placeholder="your@email.com"
                  placeholderTextColor={Colors.textMuted}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  editable={!loading}
                  selectionColor={Colors.gold}
                />
              </View>
              {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Password</Text>
              <View style={[styles.inputWrapper, errors.password && styles.inputError]}>
                <Text style={styles.inputIcon}>🔒</Text>
                <TextInput
                  style={styles.input}
                  value={password}
                  onChangeText={(t) => { setPassword(t); if (errors.password) setErrors((e) => ({ ...e, password: null })); }}
                  placeholder="Create a password"
                  placeholderTextColor={Colors.textMuted}
                  secureTextEntry
                  editable={!loading}
                  selectionColor={Colors.gold}
                />
              </View>
              {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}
              {password.length > 0 && (
                <View style={styles.strengthRow}>
                  {[1, 2, 3, 4].map((level) => (
                    <View key={level} style={[styles.strengthSeg, { backgroundColor: strength >= level ? strengthColors[strength] : Colors.border }]} />
                  ))}
                  <Text style={[styles.strengthText, { color: strengthColors[strength] || Colors.textMuted }]}>
                    {strengthLabels[strength]}
                  </Text>
                </View>
              )}
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Confirm Password</Text>
              <View style={[styles.inputWrapper, errors.confirmPassword && styles.inputError]}>
                <Text style={styles.inputIcon}>🔒</Text>
                <TextInput
                  style={styles.input}
                  value={confirmPassword}
                  onChangeText={(t) => { setConfirmPassword(t); if (errors.confirmPassword) setErrors((e) => ({ ...e, confirmPassword: null })); }}
                  placeholder="Confirm password"
                  placeholderTextColor={Colors.textMuted}
                  secureTextEntry
                  editable={!loading}
                  selectionColor={Colors.gold}
                />
              </View>
              {errors.confirmPassword && <Text style={styles.errorText}>{errors.confirmPassword}</Text>}
            </View>

            <View style={styles.infoBox}>
              <Text style={styles.infoIcon}>ℹ</Text>
              <Text style={styles.infoText}>Password must be at least 6 characters</Text>
            </View>

            <PrimaryButton
              title="Create Account"
              onPress={handleRegister}
              loading={loading}
              disabled={loading}
            />

            <View style={styles.footer}>
              <Text style={styles.footerText}>Already have an account? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Login')} disabled={loading}>
                <Text style={styles.footerLink}>Sign In</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, backgroundColor: Colors.bg },
  flex: { flex: 1 },
  scrollContent: { flexGrow: 1 },
  logoSection: { alignItems: 'center', paddingTop: 60, paddingBottom: 32 },
  backButton: { alignSelf: 'flex-start', marginLeft: Spacing.md, marginBottom: Spacing.sm, padding: Spacing.sm },
  backIcon: { fontSize: 24, color: Colors.text },
  logoIcon: { fontSize: 48, marginBottom: Spacing.sm },
  appName: { fontSize: 32, fontWeight: '800', color: Colors.text, letterSpacing: 1 },
  tagline: { fontSize: Typography.sizes.sm, color: Colors.textMuted, marginTop: Spacing.xs, letterSpacing: 2, textTransform: 'uppercase' },
  formSection: { paddingHorizontal: Spacing.lg, paddingBottom: Spacing.xxl },
  inputGroup: { marginBottom: Spacing.md },
  inputLabel: { fontSize: Typography.sizes.sm, fontWeight: Typography.weights.semibold, color: Colors.textSecondary, marginBottom: Spacing.sm },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.surfaceSecondary, borderWidth: 1.5, borderColor: Colors.border, borderRadius: 12, paddingHorizontal: Spacing.md, height: 52 },
  inputError: { borderColor: Colors.error },
  inputIcon: { fontSize: 16, marginRight: Spacing.sm },
  input: { flex: 1, fontSize: Typography.sizes.md, color: Colors.text, paddingVertical: 0 },
  errorText: { fontSize: Typography.sizes.xs, color: Colors.error, marginTop: Spacing.xs, marginLeft: 2 },
  strengthRow: { flexDirection: 'row', alignItems: 'center', marginTop: Spacing.sm, gap: 4 },
  strengthSeg: { flex: 1, height: 4, borderRadius: 2 },
  strengthText: { fontSize: Typography.sizes.xs, fontWeight: Typography.weights.semibold, width: 44, textAlign: 'right' },
  infoBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.surfaceSecondary, padding: Spacing.md, borderRadius: 12, marginBottom: Spacing.lg, gap: Spacing.sm, borderWidth: 1, borderColor: Colors.border },
  infoIcon: { fontSize: 16 },
  infoText: { fontSize: Typography.sizes.sm, color: Colors.textSecondary, flex: 1 },
  footer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: Spacing.lg },
  footerText: { fontSize: Typography.sizes.sm, color: Colors.textSecondary },
  footerLink: { fontSize: Typography.sizes.sm, fontWeight: Typography.weights.bold, color: Colors.gold },
});
