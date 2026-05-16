import React from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface AccountViewProps {
  profile: any;
  onUpdateProfile: (profile: any) => Promise<void>;
  onLogout: () => void;
  onSupportClick: () => void;
}

export const AccountView: React.FC<AccountViewProps> = ({ profile, onUpdateProfile, onLogout, onSupportClick }) => {
  const [isEditing, setIsEditing] = React.useState(false);
  const [formData, setFormData] = React.useState({
    email: '',
    phone: '',
    image: ''
  });

  React.useEffect(() => {
    if (profile) {
      setFormData({
        email: profile.email || '',
        phone: profile.phone || '',
        image: profile.image || ''
      });
    }
  }, [profile]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onUpdateProfile(formData);
    setIsEditing(false);
  };

  const currentProfile = profile || {
    email: 'info@rotibakaroke.com',
    phone: '+62 812 3456 7890',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCuC-t0tGmqNwDrbBsjfSiytrDsUIojBQoQxVq2gTGJUQHuyXAY3YOCRadWM4eafvuI2w8TdJXmGu7Yjv-o5eElGKlCMRZs7-VklUweO4APLN_OdHoUGtFnDFLaL4Lp70PvPU-_it6RqR6VssdsM9k4p2k0eskFORuanZ4tk74C_dvs14DGjPYQmaDw5mM9VzKUnjcCupvxHROc6C__V77koCZ_P2v1bMQTlv4vyhMcL2UDZZUdw-CmjG2B2K_rfI3kMtfLzEYMpco'
  };

  return (
    <div className="max-w-md mx-auto px-6 py-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-32">
      {/* Top Section: Large Centered Avatar */}
      <section className="flex flex-col items-center mb-8 relative z-10">
        <div className="w-32 h-32 rounded-full border-4 border-white shadow-xl overflow-hidden ring-1 ring-black/5 bg-surface-container">
          <img 
            src={currentProfile.image}
            className="w-full h-full object-cover"
            alt="Manager Profile"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      {/* Profile Container: Email and Phone Info */}
      <div className="bg-surface-container-lowest rounded-[32px] p-6 shadow-sm border border-outline-variant/30 mb-6 -mt-16 pt-20">
        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-[20px]">mail</span>
            </div>
            <div className="flex-1">
              <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-1">Email</p>
              <div className="flex items-center gap-2">
                <p className="font-bold text-on-surface">{currentProfile.email}</p>
                <span className="material-symbols-outlined text-outline-variant text-[16px]">verified</span>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-[20px]">phone</span>
            </div>
            <div>
              <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-1">Phone</p>
              <p className="font-bold text-on-surface">{currentProfile.phone}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        <button 
          onClick={() => setIsEditing(true)}
          className="w-full flex items-center justify-center gap-3 bg-surface-container-lowest border border-outline-variant/50 p-4 rounded-2xl font-bold text-on-surface hover:bg-surface-container active:scale-[0.98] transition-all shadow-sm"
        >
          <span className="material-symbols-outlined text-primary">person_edit</span>
          <span>Ubah Profil</span>
        </button>

        <button 
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-3 bg-surface-container-lowest border border-outline-variant/50 p-4 rounded-2xl font-bold text-error hover:bg-error-container/10 active:scale-[0.98] transition-all shadow-sm"
        >
          <span className="material-symbols-outlined">logout</span>
          <span>Logout</span>
        </button>
      </div>

      {/* Edit Modal */}
      <AnimatePresence>
        {isEditing && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsEditing(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100]"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed inset-x-6 top-1/2 -translate-y-1/2 z-[101] bg-surface-container-lowest rounded-[32px] shadow-2xl border border-outline-variant/30 overflow-y-auto max-h-[85vh] no-scrollbar"
            >
              <form onSubmit={handleSubmit} className="p-8">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="font-display text-2xl font-bold text-on-surface">Ubah Profil</h3>
                  <button 
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant"
                  >
                    <span className="material-symbols-outlined text-xl">close</span>
                  </button>
                </div>

                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-primary uppercase tracking-widest ml-1">Email Address</label>
                    <div className="relative">
                      <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">mail</span>
                      <input 
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                        className="w-full h-14 pl-12 pr-4 rounded-2xl bg-surface-container-low border-none focus:ring-2 focus:ring-primary/20 text-on-surface font-medium"
                        placeholder="email@example.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-black text-primary uppercase tracking-widest ml-1">Phone Number</label>
                    <div className="relative">
                      <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">phone</span>
                      <input 
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                        className="w-full h-14 pl-12 pr-4 rounded-2xl bg-surface-container-low border-none focus:ring-2 focus:ring-primary/20 text-on-surface font-medium"
                        placeholder="+62 ..."
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-black text-primary uppercase tracking-widest ml-1">Photo Profile</label>
                    <div 
                      onDragOver={(e) => { e.preventDefault(); e.currentTarget.classList.add('bg-primary/5', 'border-primary/50'); }}
                      onDragLeave={(e) => { e.preventDefault(); e.currentTarget.classList.remove('bg-primary/5', 'border-primary/50'); }}
                      onDrop={(e) => {
                        e.preventDefault();
                        e.currentTarget.classList.remove('bg-primary/5', 'border-primary/50');
                        const file = e.dataTransfer.files[0];
                        if (file && file.type.startsWith('image/')) {
                          const reader = new FileReader();
                          reader.onload = (event) => setFormData(prev => ({ ...prev, image: event.target?.result as string }));
                          reader.readAsDataURL(file);
                        }
                      }}
                      onClick={() => document.getElementById('fileInput')?.click()}
                      className="w-full min-h-[160px] border-2 border-dashed border-outline-variant/50 rounded-2xl bg-surface-container-low flex flex-col items-center justify-center gap-3 p-6 cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-all group"
                    >
                      <input 
                        id="fileInput"
                        type="file" 
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onload = (event) => setFormData(prev => ({ ...prev, image: event.target?.result as string }));
                            reader.readAsDataURL(file);
                          }
                        }}
                      />
                      {formData.image ? (
                        <div className="relative group/image">
                          <img 
                            src={formData.image} 
                            className="w-24 h-24 rounded-full object-cover shadow-lg border-2 border-white ring-1 ring-black/5" 
                            alt="Preview" 
                          />
                          <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover/image:opacity-100 transition-opacity">
                            <span className="material-symbols-outlined text-white">edit</span>
                          </div>
                        </div>
                      ) : (
                        <div className="w-16 h-16 rounded-full bg-surface-container-lowest flex items-center justify-center text-outline group-hover:text-primary transition-colors">
                          <span className="material-symbols-outlined text-3xl">add_a_photo</span>
                        </div>
                      )}
                      <div className="text-center">
                        <p className="font-bold text-sm text-on-surface">
                          {formData.image ? 'Ubah Foto' : 'Pilih atau Tarik Foto'}
                        </p>
                        <p className="text-[10px] font-medium text-on-surface-variant uppercase tracking-wider mt-1">
                          PNG, JPG up to 2MB
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full h-14 bg-primary text-on-primary rounded-2xl font-black text-lg mt-10 hover:bg-primary-container hover:text-on-primary-container shadow-lg shadow-primary/25 active:scale-[0.98] transition-all flex items-center justify-center gap-3"
                >
                  <span className="material-symbols-outlined">save</span>
                  Simpan Perubahan
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="text-center mt-12 py-4 opacity-30">
        <p className="text-[10px] font-black uppercase tracking-[0.3em]">Roti Bakar Oke POS v2.4.1</p>
      </div>
    </div>
  );
};
