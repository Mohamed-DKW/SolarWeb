import OfferForm from '../components/OfferForm';
import ResultsView from '../components/ResultsView';
import { useOfferForm } from '../hooks/useOfferForm';
import { useProvinces } from '../hooks/useProvinces';

// Shows the form, or the offer once it has been calculated
export default function CalculatorPage() {
  // State lives here so the values survive the change of screen
  const form = useOfferForm();
  const provinces = useProvinces();

  return (
    <main>
      <h1>SolarWeb</h1>
      {form.result ? (
        <ResultsView offer={form.result.offer} input={form.result.input} onEdit={form.closeResult} />
      ) : (
        <>
          <p>Enter the home details to calculate a solar offer.</p>
          <OfferForm form={form} provinces={provinces} />
        </>
      )}
    </main>
  );
}
