export interface PublicProfile {
  email: string;
  whatsapp: string;
  github: string;
  linkedin: string;
  location: string;
  resumeUrl: string;
}

let profileRequest: Promise<PublicProfile> | undefined;

export function getPublicProfile(): Promise<PublicProfile> {
  if (!profileRequest) {
    profileRequest = fetch("/api/profile")
      .then(async (response) => {
        if (!response.ok) {
          throw new Error("Failed to load public profile.");
        }

        return (await response.json()) as PublicProfile;
      })
      .catch((error: unknown) => {
        profileRequest = undefined;
        console.error("Failed to load public profile.", error);
        throw error;
      });
  }

  return profileRequest;
}
