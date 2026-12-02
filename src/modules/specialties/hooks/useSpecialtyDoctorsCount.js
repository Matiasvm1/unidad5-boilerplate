import { countSpecialtyDoctors } from '../services/specialtiesService';
import useAsync from '../../shared/hooks/useAsync';

// Cuenta los médicos de una especialidad antes de dejar eliminarla.
// Exposes run (resolves to the count), loading and error.
function useSpecialtyDoctorsCount() {
  return useAsync(countSpecialtyDoctors);
}

export default useSpecialtyDoctorsCount;
