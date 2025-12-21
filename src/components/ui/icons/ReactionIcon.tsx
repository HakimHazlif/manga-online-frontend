import { ReactionType } from '@/types/comment';

const ReactionIcon = ({ currentIcon }: { currentIcon: ReactionType }) => {
  return (
    <div className="relative">
      <currentIcon.Icon
        size={24}
        style={{
          color: currentIcon.iconColor,
        }}
        className="relative z-10"
      />
      {currentIcon.name !== 'like' && currentIcon.name !== 'love' && (
        <div className="absolute rounded-full w-5.5 h-5.5 bg-black z-0 top-1/2 left-1/2 -translate-1/2"></div>
      )}
    </div>
  );
};

export default ReactionIcon;
