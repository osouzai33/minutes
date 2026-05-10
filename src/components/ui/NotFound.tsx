interface NotFoundProps {
  message?: string;
}

export function NotFound({
  message = "見つかりません",
}: NotFoundProps) {
  return (
    <div className="text-center py-12">
      <p className="text-gray-600">{message}</p>
    </div>
  );
}
