import {
  db,
  auth,
  doc,
  collection,
  query,
  where,
  getDocs,
  getDoc,
  setDoc,
  deleteDoc,
  serverTimestamp,
  handleFirestoreError,
  OperationType,
  FirebaseUser,
} from './firebase';
import { Claim, SurveyorProfile, Organization } from '../types';

/**
 * Ensures that both Organization and User Profile documents exist in Cloud Firestore
 * for the authenticated Firebase user. Automatically creates them if they don't exist.
 */
export async function ensureUserAndOrganization(
  firebaseUser: FirebaseUser,
  customDetails?: {
    name?: string;
    licenseNumber?: string;
    firmName?: string;
  }
): Promise<SurveyorProfile> {
  const uid = firebaseUser.uid;
  const userPath = `users/${uid}`;
  const orgId = `org_${uid}`;
  const orgPath = `organizations/${orgId}`;

  try {
    // 1. Check if User profile exists in Firestore
    const userDocRef = doc(db, 'users', uid);
    const userSnap = await getDoc(userDocRef);

    if (userSnap.exists()) {
      const data = userSnap.data();
      const profile: SurveyorProfile = {
        id: uid,
        uid: uid,
        displayName: data.displayName || data.name || firebaseUser.displayName || 'Licensed Adjuster',
        name: data.name || data.displayName || firebaseUser.displayName || 'Licensed Adjuster',
        email: data.email || firebaseUser.email || '',
        organizationId: data.organizationId || orgId,
        role: data.role || 'owner',
        licenseNumber: data.licenseNumber || 'LA-DXB-001',
        licenseCategory: data.licenseCategory || 'Senior Chartered Loss Adjuster (Motor & Property)',
        firmName: data.firmName || 'Licensed Loss Adjusting Practice LLC',
        phone: data.phone || firebaseUser.phoneNumber || '',
        address: data.address || 'Dubai, UAE',
        sealText: data.sealText || 'LICENSED LOSS ADJUSTER • MOTOR CLAIMS • UAE',
        currency: data.currency || 'AED',
        taxNameDefault: data.taxNameDefault || 'VAT',
        taxRateDefault: data.taxRateDefault ?? 5,
        taxEnabledDefault: data.taxEnabledDefault ?? true,
      };

      // If user had no organizationId in Firestore, create organization and link it
      if (!data.organizationId) {
        const orgDocRef = doc(db, 'organizations', orgId);
        await setDoc(
          orgDocRef,
          {
            id: orgId,
            name: profile.firmName || `${profile.name}'s Practice`,
            ownerId: uid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          },
          { merge: true }
        );

        await setDoc(userDocRef, { organizationId: orgId, updatedAt: serverTimestamp() }, { merge: true });
        profile.organizationId = orgId;
      }

      return profile;
    }

    // 2. Organization does not exist for new user -> Create Organization in Firestore
    const orgDocRef = doc(db, 'organizations', orgId);
    const orgData: Organization = {
      id: orgId,
      name:
        customDetails?.firmName ||
        (customDetails?.name
          ? `${customDetails.name}'s Loss Adjusting Practice`
          : firebaseUser.displayName
          ? `${firebaseUser.displayName}'s Adjusting Firm`
          : 'Licensed Loss Adjusting Practice LLC'),
      ownerId: uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    await setDoc(orgDocRef, orgData);

    // 3. Create User Profile document in Firestore
    const displayName =
      customDetails?.name ||
      firebaseUser.displayName ||
      firebaseUser.email?.split('@')[0] ||
      'Licensed Adjuster';

    const userProfileData = {
      uid: uid,
      id: uid,
      displayName: displayName,
      name: displayName,
      email: firebaseUser.email || '',
      organizationId: orgId,
      role: 'owner',
      licenseNumber:
        customDetails?.licenseNumber ||
        'LA-' + Math.floor(10000 + Math.random() * 90000) + '-DXB',
      licenseCategory: 'Senior Chartered Loss Adjuster (Motor & Property)',
      firmName: customDetails?.firmName || orgData.name,
      phone: firebaseUser.phoneNumber || '+971 4 300 0000',
      address: 'Dubai, UAE',
      sealText: 'LICENSED LOSS ADJUSTER • MOTOR CLAIMS • UAE',
      currency: 'AED',
      taxNameDefault: 'VAT',
      taxRateDefault: 5,
      taxEnabledDefault: true,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    await setDoc(userDocRef, userProfileData);

    return {
      id: uid,
      uid: uid,
      displayName: userProfileData.displayName,
      name: userProfileData.name,
      email: userProfileData.email,
      organizationId: userProfileData.organizationId,
      role: userProfileData.role,
      licenseNumber: userProfileData.licenseNumber,
      licenseCategory: userProfileData.licenseCategory,
      firmName: userProfileData.firmName,
      phone: userProfileData.phone,
      address: userProfileData.address,
      sealText: userProfileData.sealText,
      currency: userProfileData.currency as any,
      taxNameDefault: userProfileData.taxNameDefault,
      taxRateDefault: userProfileData.taxRateDefault,
      taxEnabledDefault: userProfileData.taxEnabledDefault,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${userPath} & ${orgPath}`);
    throw error;
  }
}

export async function getUserProfile(userId: string): Promise<SurveyorProfile | null> {
  if (!auth.currentUser || auth.currentUser.uid !== userId) {
    return null;
  }
  const path = `users/${userId}`;
  try {
    const snap = await getDoc(doc(db, 'users', userId));
    if (snap.exists()) {
      const data = snap.data();
      return {
        id: userId,
        uid: userId,
        displayName: data.displayName || data.name || 'Licensed Adjuster',
        name: data.name || data.displayName || 'Licensed Adjuster',
        email: data.email || '',
        organizationId: data.organizationId || `org_${userId}`,
        role: data.role || 'owner',
        licenseNumber: data.licenseNumber || 'LA-PENDING',
        licenseCategory: data.licenseCategory || 'Senior Chartered Loss Adjuster (Motor & Property)',
        firmName: data.firmName || 'Licensed Loss Adjusting Practice LLC',
        phone: data.phone || '',
        address: data.address || 'Dubai, UAE',
        sealText: data.sealText || 'LICENSED LOSS ADJUSTER • MOTOR CLAIMS • UAE',
        currency: data.currency || 'AED',
        taxNameDefault: data.taxNameDefault || 'VAT',
        taxRateDefault: data.taxRateDefault ?? 5,
        taxEnabledDefault: data.taxEnabledDefault ?? true,
      };
    }
    return null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
    return null;
  }
}

export async function saveUserProfile(userId: string, profile: SurveyorProfile): Promise<void> {
  if (!auth.currentUser || auth.currentUser.uid !== userId) {
    return;
  }
  const path = `users/${userId}`;
  try {
    await setDoc(
      doc(db, 'users', userId),
      {
        ...profile,
        uid: userId,
        id: userId,
        displayName: profile.name || profile.displayName,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
    throw error;
  }
}

export async function fetchUserClaimsFromFirestore(userId: string): Promise<Claim[]> {
  if (!auth.currentUser || auth.currentUser.uid !== userId) {
    return [];
  }
  const path = 'claims';
  try {
    const q = query(collection(db, 'claims'), where('userId', '==', userId));
    const querySnapshot = await getDocs(q);
    const claims: Claim[] = [];
    querySnapshot.forEach((docSnap) => {
      claims.push(docSnap.data() as Claim);
    });
    // Sort newest first
    claims.sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());
    return claims;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
    return [];
  }
}

export async function saveClaimToFirestore(
  claim: Claim,
  userId: string,
  organizationId?: string
): Promise<Claim> {
  if (!auth.currentUser || auth.currentUser.uid !== userId) {
    throw new Error('Authentication required to save claims to Cloud Firestore.');
  }
  const path = `claims/${claim.id}`;
  try {
    const payload = {
      ...claim,
      userId,
      organizationId: organizationId || claim.organizationId || `org_${userId}`,
      updatedAt: new Date().toISOString(),
    };
    await setDoc(doc(db, 'claims', claim.id), payload, { merge: true });
    return payload;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
    throw error;
  }
}

export async function deleteClaimFromFirestore(claimId: string): Promise<void> {
  if (!auth.currentUser) {
    throw new Error('Authentication required to delete claim.');
  }
  const path = `claims/${claimId}`;
  try {
    await deleteDoc(doc(db, 'claims', claimId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
    throw error;
  }
}
