import { countDoctorBookedAppointments } from '../services/doctorsService';
import useAsync from '../../shared/hooks/useAsync';

// Cuenta los turnos confirmados de un médico antes de dejar eliminarlo.
// Exposes run (resolves to the count), loading and error.
function useDoctorAppointmentsCount() {
  return useAsync(countDoctorBookedAppointments);
}

export default useDoctorAppointmentsCount;
