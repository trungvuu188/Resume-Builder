import { useAppSelector, useAppDispatch } from '@store/hooks';
import { updatePersonalInfo } from '@store/slices/userSlice';
import { Button } from '@components/UI/Button';
import { ImageUploader } from '@components/UI/ImageUploader';
import './PersonalInfoForm.scss';

export const PersonalInfoForm: React.FC = () => {
  const dispatch = useAppDispatch();
  const personalInfo = useAppSelector(state => state.user.personalInfo);

  const handleInputChange = (field: string, value: string) => {
    dispatch(updatePersonalInfo({ [field]: value }));
  };

  const handlePhotoUpload = (file: File, dataUrl: string) => {
    dispatch(updatePersonalInfo({ photo: dataUrl }));
  };

  return (
    <form className="personal-info-form">
      <div className="personal-info-form__section">
        <h3 className="personal-info-form__title">Personal Information</h3>
        
        <div className="personal-info-form__row">
          <div className="personal-info-form__field">
            <label className="personal-info-form__label">Full Name *</label>
            <input
              type="text"
              className="input"
              value={personalInfo.fullName}
              onChange={(e) => handleInputChange('fullName', e.target.value)}
              placeholder="John Doe"
              required
            />
          </div>
        </div>

        <div className="personal-info-form__row">
          <div className="personal-info-form__field">
            <label className="personal-info-form__label">Email *</label>
            <input
              type="email"
              className="input"
              value={personalInfo.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              placeholder="john.doe@example.com"
              required
            />
          </div>
          
          <div className="personal-info-form__field">
            <label className="personal-info-form__label">Phone *</label>
            <input
              type="tel"
              className="input"
              value={personalInfo.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              placeholder="+1 (555) 123-4567"
              required
            />
          </div>
        </div>

        <div className="personal-info-form__row">
          <div className="personal-info-form__field">
            <label className="personal-info-form__label">Address</label>
            <input
              type="text"
              className="input"
              value={personalInfo.address}
              onChange={(e) => handleInputChange('address', e.target.value)}
              placeholder="123 Main St, City, State 12345"
            />
          </div>
        </div>

        <div className="personal-info-form__row">
          <div className="personal-info-form__field">
            <label className="personal-info-form__label">Website</label>
            <input
              type="url"
              className="input"
              value={personalInfo.website}
              onChange={(e) => handleInputChange('website', e.target.value)}
              placeholder="https://johndoe.com"
            />
          </div>
          
          <div className="personal-info-form__field">
            <label className="personal-info-form__label">LinkedIn</label>
            <input
              type="url"
              className="input"
              value={personalInfo.linkedin}
              onChange={(e) => handleInputChange('linkedin', e.target.value)}
              placeholder="https://linkedin.com/in/johndoe"
            />
          </div>
        </div>
      </div>

      <div className="personal-info-form__section">
        <h3 className="personal-info-form__title">Profile Photo</h3>
        
        <div className="personal-info-form__photo-section">
          {personalInfo.photo ? (
            <div className="personal-info-form__photo-preview">
              <img 
                src={personalInfo.photo} 
                alt="Profile" 
                className="personal-info-form__photo-image"
              />
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleInputChange('photo', '')}
                className="personal-info-form__photo-remove"
              >
                Remove
              </Button>
            </div>
          ) : (
            <ImageUploader
              onImageUpload={handlePhotoUpload}
              accept={['image/jpeg', 'image/png']}
              maxSize={2 * 1024 * 1024} // 2MB
              className="personal-info-form__photo-uploader"
            />
          )}
        </div>
      </div>
    </form>
  );
};