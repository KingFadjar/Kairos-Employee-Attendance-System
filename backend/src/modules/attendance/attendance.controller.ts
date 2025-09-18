
import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt.guard';
import { CurrentUser } from '../../common/decorators/user.decorator';
import { AttendanceService } from './attendance.service';
import { MarkDto, SummaryQuery } from './dto';

@Controller('attendance')
@UseGuards(JwtAuthGuard)
export class AttendanceController {
  constructor(private service: AttendanceService) {}

  @Post('mark')
  mark(@CurrentUser() user: any, @Body() dto: MarkDto) {
    return this.service.mark(user.userId, dto.status);
  }

  @Get('summary')
  summary(@CurrentUser() user: any, @Query() q: SummaryQuery) {
    return this.service.summary(user.role === 'ADMIN' && q.userId ? q.userId : user.userId, q.from, q.to);
  }

  @Get('all')
  all(@Query() q: SummaryQuery) {
    return this.service.allSubmissions(q.from, q.to);
  }
}
