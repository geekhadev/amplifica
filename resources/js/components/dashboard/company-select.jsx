import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useForm, usePage } from '@inertiajs/react';
import { useEffect } from 'react';

const CompanySelect = () => {
  const { companies, company, auth } = usePage().props;

  const { post, processing } = useForm({
    company_id: company ? company.id : null,
  });

  const handleChange = value => {
    post(route('configuration.companies.change-company', { company: value }), {
      preserveState: false,
    });
  };

  useEffect(() => {
    if (auth.user.user_type === 'Owner' && companies?.length > 0 && !company) {
      handleChange(companies[0].id);
    }
  }, [companies, company, auth.user.user_type]);

  return (
    <Select defaultValue={company?.id} onValueChange={handleChange}>
      <SelectTrigger className="border-none text-sm whitespace-nowrap shadow-none">
        <SelectValue placeholder={processing ? 'Cargando...' : company?.name} />
      </SelectTrigger>
      <SelectContent className="z-[9999]">
        {companies?.map(company => (
          <SelectItem key={company.id} value={company.id}>
            <span className="mr-1 inline-block h-2 w-2 rounded-full bg-green-500"></span>
            {company.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};

export default CompanySelect;
