const MangaDetails = ({ summary }: { summary: string }) => {
  return (
    <article className="text-main-text-color leading-relaxed">
      <h3 className="text-xl font-bold mb-4">القصة</h3>
      <p>{summary}</p>
    </article>
  );
};
export default MangaDetails;
