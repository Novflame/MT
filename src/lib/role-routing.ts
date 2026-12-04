export function getRoleHomeRoute(role: string | null): string {
  switch (role) {
    case "principal":
    case "deputy":
      return "/dashboard";
    case "accountant":
      return "/finance";
    case "teacher":
    case "head_of_class":
      return "/teacher";
    case "head_of_department":
      return "/department-heads";
    case "parent":
      return "/parent";
    case "student":
      return "/student";
    default:
      return "/login";
  }
}
